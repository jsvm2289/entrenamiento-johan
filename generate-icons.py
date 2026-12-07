#!/usr/bin/env python3
"""Generate the app icons using only the Python standard library."""
import struct, zlib
from pathlib import Path

def chunk(name, data):
    return struct.pack('!I', len(data)) + name + data + struct.pack('!I', zlib.crc32(name + data) & 0xffffffff)

def icon(size):
    rows = bytearray()
    for y in range(size):
        rows.append(0)
        for x in range(size):
            # A block J, centered inside the rounded visual field.
            u, v = x / size, y / size
            mark = (.58 < u < .72 and .23 < v < .66) or (.27 < u < .72 and .20 < v < .32) or (.28 < u < .68 and .64 < v < .76) or (.27 < u < .40 and .54 < v < .70)
            rows.extend((185,242,109) if mark else (22,35,24))
    header=struct.pack('!IIBBBBB',size,size,8,2,0,0,0)
    return b'\x89PNG\r\n\x1a\n'+chunk(b'IHDR',header)+chunk(b'IDAT',zlib.compress(bytes(rows),9))+chunk(b'IEND',b'')
for n in (180,192,512):
    Path(f'icon-{n}.png').write_bytes(icon(n))
