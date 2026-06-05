import argparse
import math
from pathlib import Path

from fontTools.pens.recordingPen import RecordingPen
from fontTools.ttLib import TTFont


def midpoint(a, b):
    return ((a[0] + b[0]) / 2, (a[1] + b[1]) / 2)


def quad_point(p0, p1, p2, t):
    mt = 1 - t
    return (
        mt * mt * p0[0] + 2 * mt * t * p1[0] + t * t * p2[0],
        mt * mt * p0[1] + 2 * mt * t * p1[1] + t * t * p2[1],
    )


def cubic_point(p0, p1, p2, p3, t):
    mt = 1 - t
    return (
        mt**3 * p0[0] + 3 * mt * mt * t * p1[0] + 3 * mt * t * t * p2[0] + t**3 * p3[0],
        mt**3 * p0[1] + 3 * mt * mt * t * p1[1] + 3 * mt * t * t * p2[1] + t**3 * p3[1],
    )


def flatten_glyph(font_path, char, segments):
    font = TTFont(font_path)
    glyph_set = font.getGlyphSet()
    cmap = font.getBestCmap()
    glyph_name = cmap.get(ord(char))
    if not glyph_name:
        raise ValueError(f"Font does not contain U+{ord(char):04X} ({char!r})")

    pen = RecordingPen()
    glyph_set[glyph_name].draw(pen)

    contours = []
    contour = []
    current = None
    start = None

    for op, pts in pen.value:
        if op == "moveTo":
            if contour:
                contours.append(contour)
            current = tuple(pts[0])
            start = current
            contour = [current]
        elif op == "lineTo":
            current = tuple(pts[0])
            contour.append(current)
        elif op == "qCurveTo":
            controls = [None if point is None else tuple(point) for point in pts]
            if controls[-1] is None:
                controls[-1] = start

            p0 = current
            for index, p1 in enumerate(controls[:-1]):
                p2 = controls[-1] if index == len(controls) - 2 else midpoint(p1, controls[index + 1])
                for step in range(1, segments + 1):
                    contour.append(quad_point(p0, p1, p2, step / segments))
                p0 = p2
            current = p0
        elif op == "curveTo":
            p1, p2, p3 = [tuple(point) for point in pts]
            for step in range(1, segments + 1):
                contour.append(cubic_point(current, p1, p2, p3, step / segments))
            current = p3
        elif op == "closePath":
            if contour and contour[0] != contour[-1]:
                contour.append(contour[0])
            if contour:
                contours.append(contour)
            contour = []
            current = None
            start = None
        elif op == "endPath":
            if contour:
                contours.append(contour)
            contour = []
            current = None
            start = None

    if contour:
        contours.append(contour)

    return contours


def transform_contours(contours, height_mm, center_x, center_y):
    points = [point for contour in contours for point in contour]
    min_x = min(point[0] for point in points)
    max_x = max(point[0] for point in points)
    min_y = min(point[1] for point in points)
    max_y = max(point[1] for point in points)
    glyph_h = max_y - min_y
    scale = height_mm / glyph_h
    glyph_w = (max_x - min_x) * scale
    offset_x = center_x - glyph_w / 2 - min_x * scale
    offset_y = center_y - height_mm / 2 - min_y * scale

    transformed = []
    for contour in contours:
        transformed.append([(x * scale + offset_x, y * scale + offset_y) for x, y in contour])

    return transformed


def dxf_header():
    return [
        "0",
        "SECTION",
        "2",
        "HEADER",
        "9",
        "$INSUNITS",
        "70",
        "4",
        "0",
        "ENDSEC",
        "0",
        "SECTION",
        "2",
        "TABLES",
        "0",
        "TABLE",
        "2",
        "LAYER",
        "70",
        "1",
        "0",
        "LAYER",
        "2",
        "LEGEND",
        "70",
        "0",
        "62",
        "7",
        "6",
        "CONTINUOUS",
        "0",
        "ENDTAB",
        "0",
        "ENDSEC",
        "0",
        "SECTION",
        "2",
        "ENTITIES",
    ]


def dxf_footer():
    return ["0", "ENDSEC", "0", "EOF"]


def lwpolyline(contour):
    closed = len(contour) > 2 and distance(contour[0], contour[-1]) < 1e-6
    points = contour[:-1] if closed else contour
    lines = [
        "0",
        "LWPOLYLINE",
        "8",
        "LEGEND",
        "90",
        str(len(points)),
        "70",
        "1" if closed else "0",
    ]
    for x, y in points:
        lines.extend(["10", f"{x:.5f}", "20", f"{y:.5f}"])
    return lines


def distance(a, b):
    return math.hypot(a[0] - b[0], a[1] - b[1])


def write_dxf(path, contours):
    lines = dxf_header()
    for contour in contours:
        lines.extend(lwpolyline(contour))
    lines.extend(dxf_footer())
    path.write_text("\n".join(lines) + "\n", encoding="ascii")


def main():
    parser = argparse.ArgumentParser(description="Generate a single-letter outline DXF from a TrueType/OpenType font.")
    parser.add_argument("letter")
    parser.add_argument("--font", default=r"C:\Windows\Fonts\bahnschrift.ttf")
    parser.add_argument("--output", default=None)
    parser.add_argument("--height-mm", type=float, default=6.0)
    parser.add_argument("--center-x-mm", type=float, default=9.0)
    parser.add_argument("--center-y-mm", type=float, default=9.0)
    parser.add_argument("--segments", type=int, default=14)
    args = parser.parse_args()

    letter = args.letter[0]
    output = Path(args.output or f"dxf/{letter.upper()}.dxf")
    output.parent.mkdir(parents=True, exist_ok=True)

    contours = flatten_glyph(args.font, letter, args.segments)
    contours = transform_contours(contours, args.height_mm, args.center_x_mm, args.center_y_mm)
    write_dxf(output, contours)
    print(f"Wrote {output} ({len(contours)} contours, {args.height_mm:g}mm high)")


if __name__ == "__main__":
    main()
