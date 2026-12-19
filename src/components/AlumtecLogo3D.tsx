import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface PolygonPiece {
  t: 'red' | 'gray';
  x: number;
  y: number;
  w: number;
  h: number;
  o: [number, number][];
  holes: [number, number][][];
}

interface LogoGeometryData {
  W: number;
  H: number;
  p: PolygonPiece[];
}

const D: LogoGeometryData = {
  W: 1792,
  H: 2193,
  p: [
    { t: 'red', x: 1435, y: 1953, w: 111, h: 177, o: [[1435, 1953], [1435, 2129], [1545, 2129], [1545, 2098], [1469, 2097], [1470, 2056], [1538, 2056], [1538, 2026], [1469, 2025], [1469, 1986], [1545, 1985], [1545, 1953]], holes: [] },
    { t: 'red', x: 1244, y: 1953, w: 151, h: 177, o: [[1244, 1953], [1244, 2129], [1277, 2129], [1278, 2007], [1283, 2011], [1357, 2128], [1394, 2129], [1394, 1953], [1360, 1953], [1359, 2066], [1355, 2064], [1286, 1953]], holes: [] },
    { t: 'red', x: 966, y: 1953, w: 35, h: 177, o: [[966, 1953], [966, 2129], [1000, 2129], [1000, 1953]], holes: [] },
    { t: 'red', x: 600, y: 1953, w: 136, h: 181, o: [[600, 1953], [600, 2070], [603, 2089], [610, 2105], [628, 2123], [651, 2132], [678, 2133], [706, 2124], [727, 2103], [735, 2079], [735, 1953], [702, 1953], [702, 2072], [697, 2086], [690, 2094], [681, 2099], [670, 2101], [655, 2099], [647, 2095], [638, 2085], [634, 2073], [634, 1953]], holes: [] },
    { t: 'red', x: 465, y: 1953, w: 113, h: 177, o: [[465, 1953], [465, 2129], [577, 2129], [577, 2097], [498, 2096], [498, 1953]], holes: [] },
    { t: 'red', x: 1569, y: 1949, w: 133, h: 185, o: [[1635, 1949], [1608, 1955], [1595, 1963], [1586, 1972], [1576, 1992], [1576, 2016], [1585, 2035], [1601, 2048], [1658, 2064], [1667, 2075], [1666, 2090], [1659, 2098], [1651, 2102], [1625, 2102], [1613, 2096], [1605, 2088], [1599, 2071], [1569, 2078], [1569, 2085], [1579, 2107], [1595, 2122], [1621, 2132], [1646, 2133], [1658, 2131], [1675, 2124], [1691, 2110], [1701, 2088], [1700, 2066], [1691, 2048], [1677, 2036], [1661, 2029], [1629, 2023], [1616, 2018], [1608, 2006], [1609, 1995], [1618, 1984], [1630, 1979], [1644, 1979], [1656, 1984], [1665, 1993], [1669, 2003], [1698, 1995], [1698, 1990], [1689, 1972], [1675, 1959], [1659, 1952]], holes: [] },
    { t: 'red', x: 1031, y: 1949, w: 182, h: 185, o: [[1109, 1950], [1086, 1956], [1074, 1962], [1058, 1974], [1047, 1987], [1038, 2004], [1033, 2021], [1031, 2038], [1032, 2056], [1035, 2070], [1043, 2089], [1052, 2102], [1066, 2115], [1093, 2129], [1113, 2133], [1131, 2133], [1147, 2130], [1167, 2122], [1184, 2110], [1194, 2099], [1209, 2069], [1212, 2054], [1212, 2029], [1208, 2010], [1201, 1994], [1181, 1970], [1168, 1961], [1149, 1953], [1123, 1949]], holes: [[[1112, 1982], [1132, 1982], [1154, 1991], [1168, 2005], [1177, 2027], [1177, 2055], [1170, 2074], [1157, 2089], [1133, 2100], [1111, 2100], [1091, 2092], [1077, 2079], [1067, 2056], [1066, 2032], [1075, 2006], [1093, 1989]]] },
    { t: 'red', x: 765, y: 1949, w: 172, h: 185, o: [[853, 1949], [836, 1951], [817, 1957], [800, 1967], [786, 1980], [777, 1993], [769, 2011], [765, 2030], [765, 2053], [769, 2072], [778, 2092], [795, 2112], [806, 2120], [829, 2130], [846, 2133], [864, 2133], [890, 2127], [909, 2116], [927, 2096], [936, 2074], [905, 2065], [896, 2082], [888, 2090], [876, 2097], [865, 2100], [845, 2100], [828, 2094], [810, 2078], [801, 2058], [800, 2029], [808, 2007], [823, 1991], [845, 1982], [865, 1982], [882, 1988], [895, 1999], [903, 2016], [934, 2008], [934, 2003], [924, 1982], [906, 1964], [883, 1953]], holes: [] },
    { t: 'red', x: 252, y: 1949, w: 182, h: 185, o: [[330, 1950], [307, 1956], [295, 1962], [279, 1974], [268, 1987], [259, 2004], [254, 2021], [252, 2038], [253, 2056], [256, 2070], [264, 2089], [273, 2102], [287, 2115], [314, 2129], [334, 2133], [352, 2133], [368, 2130], [388, 2122], [405, 2110], [415, 2099], [430, 2069], [433, 2054], [433, 2029], [429, 2010], [422, 1994], [402, 1970], [389, 1961], [370, 1953], [344, 1949]], holes: [[[333, 1982], [353, 1982], [375, 1991], [389, 2005], [398, 2027], [398, 2055], [391, 2074], [378, 2089], [354, 2100], [332, 2100], [312, 2092], [298, 2079], [288, 2056], [287, 2032], [296, 2006], [314, 1989]]] },
    { t: 'red', x: 100, y: 1949, w: 134, h: 185, o: [[166, 1949], [142, 1954], [129, 1961], [120, 1969], [108, 1990], [106, 2002], [107, 2015], [113, 2030], [126, 2044], [142, 2052], [180, 2060], [192, 2066], [199, 2077], [198, 2088], [185, 2101], [161, 2103], [147, 2098], [139, 2091], [132, 2079], [131, 2071], [100, 2078], [100, 2082], [110, 2106], [128, 2123], [148, 2131], [178, 2133], [203, 2126], [221, 2112], [232, 2090], [233, 2075], [231, 2064], [224, 2050], [205, 2034], [189, 2028], [149, 2019], [140, 2008], [140, 1996], [148, 1985], [161, 1979], [175, 1979], [186, 1983], [195, 1991], [200, 2003], [230, 1995], [230, 1992], [222, 1974], [208, 1960], [194, 1953]], holes: [] },
    { t: 'red', x: 1511, y: 1334, w: 186, h: 572, o: [[1583, 1334], [1570, 1339], [1553, 1356], [1538, 1384], [1524, 1432], [1516, 1482], [1512, 1532], [1511, 1610], [1513, 1679], [1519, 1742], [1527, 1788], [1537, 1824], [1551, 1858], [1565, 1880], [1585, 1898], [1603, 1905], [1619, 1905], [1637, 1899], [1653, 1886], [1665, 1869], [1675, 1848], [1688, 1799], [1694, 1734], [1648, 1725], [1647, 1754], [1643, 1775], [1636, 1792], [1627, 1802], [1617, 1805], [1604, 1803], [1593, 1793], [1587, 1782], [1581, 1763], [1576, 1734], [1572, 1613], [1576, 1513], [1583, 1475], [1592, 1455], [1600, 1448], [1610, 1448], [1625, 1457], [1636, 1471], [1646, 1500], [1651, 1560], [1696, 1576], [1695, 1539], [1683, 1458], [1673, 1423], [1658, 1389], [1642, 1365], [1622, 1346], [1604, 1336]], holes: [] },
    { t: 'red', x: 74, y: 1313, w: 218, h: 576, o: [[192, 1313], [186, 1314], [153, 1331], [149, 1336], [74, 1887], [124, 1887], [140, 1782], [204, 1775], [206, 1779], [220, 1886], [231, 1888], [291, 1887], [281, 1832], [281, 1820], [279, 1819], [276, 1804], [276, 1793], [274, 1792], [263, 1728], [261, 1704], [255, 1682], [245, 1613], [237, 1577]], holes: [[[172, 1508], [192, 1651], [153, 1657], [152, 1649], [169, 1509]]] },
    { t: 'red', x: 309, y: 1214, w: 148, h: 674, o: [[312, 1251], [312, 1535], [310, 1595], [312, 1598], [312, 1616], [310, 1617], [310, 1626], [312, 1627], [310, 1632], [312, 1647], [312, 1671], [310, 1672], [310, 1725], [312, 1726], [310, 1729], [310, 1755], [312, 1759], [310, 1760], [309, 1828], [310, 1837], [312, 1838], [312, 1856], [309, 1857], [309, 1878], [312, 1887], [455, 1887], [456, 1766], [451, 1765], [386, 1774], [378, 1773], [378, 1214]], holes: [] },
    { t: 'red', x: 1323, y: 1176, w: 156, h: 712, o: [[1324, 1176], [1324, 1887], [1475, 1887], [1475, 1806], [1390, 1788], [1390, 1629], [1396, 1628], [1459, 1639], [1460, 1541], [1397, 1512], [1400, 1345], [1405, 1344], [1470, 1378], [1474, 1378], [1478, 1261], [1329, 1177]], holes: [] },
    { t: 'red', x: 482, y: 1051, w: 197, h: 840, o: [[676, 1051], [666, 1054], [622, 1080], [623, 1659], [620, 1688], [612, 1717], [601, 1737], [587, 1747], [568, 1746], [552, 1732], [545, 1719], [539, 1690], [537, 1127], [482, 1157], [484, 1685], [487, 1762], [491, 1790], [498, 1816], [507, 1840], [523, 1865], [538, 1879], [550, 1886], [567, 1890], [596, 1887], [616, 1874], [633, 1856], [644, 1840], [659, 1808], [674, 1750], [678, 1704]], holes: [] },
    { t: 'red', x: 1102, y: 1049, w: 189, h: 840, o: [[1102, 1049], [1106, 1216], [1118, 1225], [1125, 1226], [1156, 1241], [1155, 1887], [1234, 1887], [1238, 1283], [1243, 1282], [1290, 1299], [1290, 1160], [1153, 1077]], holes: [] },
    { t: 'red', x: 714, y: 990, w: 363, h: 899, o: [[790, 990], [715, 1031], [714, 1886], [758, 1888], [794, 1886], [794, 1648], [796, 1639], [794, 1633], [794, 1367], [796, 1346], [800, 1348], [862, 1882], [863, 1886], [916, 1887], [923, 1885], [989, 1332], [992, 1331], [993, 1887], [1074, 1887], [1076, 1864], [1074, 1794], [1076, 1037], [1012, 1000], [994, 992], [894, 1413], [891, 1414], [871, 1330], [870, 1315], [866, 1308], [847, 1225], [846, 1212], [839, 1191], [829, 1137], [827, 1136], [822, 1116], [822, 1106], [815, 1086], [793, 990]], holes: [] },
    { t: 'gray', x: 1067, y: 1983, w: 110, h: 117, o: [[1116, 1983], [1102, 1986], [1092, 1991], [1078, 2004], [1069, 2024], [1068, 2054], [1074, 2072], [1089, 2089], [1105, 2097], [1129, 2099], [1152, 2091], [1165, 2079], [1175, 2057], [1176, 2030], [1169, 2009], [1156, 1994], [1138, 1985]], holes: [] },
    { t: 'gray', x: 288, y: 1983, w: 110, h: 117, o: [[337, 1983], [323, 1986], [313, 1991], [299, 2004], [290, 2024], [289, 2054], [295, 2072], [310, 2089], [326, 2097], [350, 2099], [373, 2091], [386, 2079], [396, 2057], [397, 2030], [390, 2009], [377, 1994], [359, 1985]], holes: [] },
    {
      t: 'gray',
      x: 73,
      y: 1935,
      w: 1658,
      h: 214,
      o: [[73, 1935], [73, 2148], [1730, 2148], [1730, 1936]],
      holes: [
        [[1435, 1952], [1547, 1953], [1546, 1986], [1470, 1986], [1470, 2025], [1539, 2026], [1538, 2057], [1470, 2057], [1470, 2096], [1545, 2096], [1547, 2098], [1547, 2129], [1545, 2131], [1434, 2130]],
        [[1243, 1952], [1286, 1952], [1357, 2064], [1359, 2064], [1359, 1953], [1395, 1953], [1394, 2131], [1357, 2130], [1280, 2009], [1278, 2009], [1278, 2130], [1242, 2130]],
        [[966, 1952], [1002, 1953], [1002, 2129], [1000, 2131], [965, 2130]],
        [[600, 1952], [635, 1953], [636, 2075], [643, 2090], [649, 2095], [660, 2099], [675, 2099], [688, 2094], [695, 2087], [699, 2079], [701, 2066], [701, 1953], [737, 1953], [736, 2082], [726, 2107], [710, 2123], [694, 2131], [682, 2134], [654, 2134], [629, 2125], [608, 2104], [602, 2091], [599, 2077]],
        [[464, 1952], [499, 1953], [499, 2096], [577, 2096], [577, 2131], [463, 2130]],
        [[1628, 1948], [1652, 1949], [1674, 1957], [1690, 1971], [1700, 1992], [1699, 1996], [1668, 2004], [1664, 1994], [1658, 1987], [1646, 1981], [1633, 1980], [1617, 1986], [1610, 1996], [1610, 2008], [1617, 2017], [1626, 2021], [1663, 2028], [1676, 2034], [1691, 2046], [1701, 2064], [1703, 2084], [1701, 2094], [1694, 2108], [1676, 2125], [1650, 2134], [1619, 2133], [1596, 2124], [1579, 2109], [1572, 2098], [1567, 2082], [1568, 2077], [1599, 2069], [1602, 2079], [1611, 2093], [1623, 2100], [1633, 2102], [1655, 2099], [1663, 2092], [1666, 2086], [1665, 2074], [1657, 2065], [1643, 2060], [1612, 2054], [1594, 2045], [1582, 2033], [1574, 2015], [1573, 2002], [1575, 1990], [1586, 1970], [1605, 1955]],
        [[1112, 1948], [1131, 1948], [1147, 1951], [1161, 1956], [1178, 1966], [1192, 1979], [1202, 1993], [1213, 2025], [1214, 2049], [1212, 2063], [1207, 2079], [1197, 2097], [1180, 2115], [1168, 2123], [1149, 2131], [1134, 2134], [1109, 2134], [1095, 2131], [1065, 2116], [1055, 2107], [1041, 2088], [1034, 2072], [1030, 2052], [1030, 2030], [1034, 2011], [1050, 1981], [1073, 1961], [1087, 1954]],
        [[838, 1949], [872, 1949], [899, 1958], [921, 1976], [928, 1986], [936, 2005], [935, 2009], [903, 2018], [894, 2000], [883, 1990], [867, 1984], [849, 1983], [833, 1987], [821, 1994], [813, 2002], [805, 2016], [801, 2032], [803, 2060], [814, 2081], [831, 2094], [851, 2099], [875, 2096], [887, 2089], [896, 2080], [905, 2063], [937, 2073], [935, 2083], [922, 2105], [901, 2123], [879, 2132], [842, 2134], [819, 2128], [807, 2122], [791, 2110], [779, 2096], [770, 2079], [765, 2062], [764, 2027], [770, 2004], [776, 1992], [790, 1974], [802, 1964], [816, 1956]],
        [[333, 1948], [352, 1948], [368, 1951], [382, 1956], [399, 1966], [413, 1979], [423, 1993], [434, 2025], [435, 2049], [433, 2063], [428, 2079], [418, 2097], [401, 2115], [389, 2123], [370, 2131], [355, 2134], [330, 2134], [316, 2131], [286, 2116], [276, 2107], [262, 2088], [255, 2072], [251, 2052], [251, 2030], [255, 2011], [271, 1981], [294, 1961], [308, 1954]],
        [[160, 1948], [184, 1949], [204, 1956], [222, 1972], [231, 1990], [231, 1995], [200, 2005], [195, 1993], [187, 1985], [177, 1981], [165, 1980], [150, 1985], [142, 1995], [141, 2006], [147, 2016], [158, 2021], [187, 2026], [206, 2033], [224, 2048], [233, 2066], [233, 2092], [224, 2110], [204, 2127], [182, 2134], [151, 2133], [129, 2125], [109, 2107], [102, 2094], [98, 2080], [99, 2077], [131, 2069], [138, 2088], [152, 2099], [165, 2102], [184, 2100], [196, 2090], [197, 2075], [190, 2066], [179, 2061], [147, 2055], [130, 2048], [115, 2035], [107, 2020], [105, 1997], [115, 1973], [133, 1957], [143, 1952]],
      ],
    },
    { t: 'gray', x: 927, y: 690, w: 806, h: 654, o: [[927, 690], [928, 883], [1721, 1341], [1729, 1343], [1732, 1340], [1732, 1224], [974, 720], [931, 690]], holes: [] },
    { t: 'gray', x: 74, y: 690, w: 804, h: 652, o: [[877, 690], [862, 698], [74, 1224], [75, 1341], [83, 1339], [876, 881]], holes: [] },
    { t: 'gray', x: 72, y: 376, w: 803, h: 821, o: [[874, 376], [871, 376], [72, 1028], [73, 1196], [874, 656]], holes: [] },
    { t: 'gray', x: 927, y: 375, w: 807, h: 824, o: [[928, 376], [928, 553], [930, 554], [930, 591], [927, 594], [930, 596], [931, 660], [973, 687], [975, 691], [1017, 716], [1051, 742], [1058, 744], [1719, 1191], [1733, 1198], [1732, 1026], [933, 375]], holes: [] },
    { t: 'gray', x: 76, y: 52, w: 802, h: 937, o: [[877, 52], [874, 52], [861, 63], [755, 168], [77, 821], [76, 988], [81, 986], [876, 348]], holes: [] },
    { t: 'gray', x: 927, y: 51, w: 804, h: 940, o: [[927, 51], [928, 350], [1726, 990], [1730, 990], [1730, 823], [1420, 522], [1403, 508], [1394, 497], [1038, 156], [965, 83], [930, 51]], holes: [] },
  ],
};

type PieceKind = 'chev' | 'letter' | 'plate' | 'small';

interface PieceUserData {
  kind: PieceKind;
  home: THREE.Vector3;
  cx: number;
  cy: number;
  hh: number;
  order: number;
  side: number;
  sc: THREE.Vector3;
  sr: THREE.Vector3;
  ph: number;
}

interface AlumtecLogo3DProps {
  className?: string;
}

const NOISE_GLSL = `float h(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}
float vn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}`;

export function AlumtecLogo3D({ className = '' }: AlumtecLogo3DProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.localClippingEnabled = true;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const cv = renderer.domElement;
    cv.style.display = 'block';
    cv.style.width = '100%';
    cv.style.height = '100%';
    cv.style.touchAction = 'pan-y';
    cv.style.cursor = 'grab';
    cv.setAttribute('aria-label', 'Logotipo interactivo 3D de Soluciones Alumtec');
    container.appendChild(cv);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);

    // Track disposable resources for complete WebGL cleanup
    const disposables = {
      geometries: [] as THREE.BufferGeometry[],
      materials: [] as THREE.Material[],
      textures: [] as THREE.Texture[],
    };

    // Blurred studio softbox PMREM environment + warm floor bounce
    const envRaw = document.createElement('canvas');
    envRaw.width = 2048;
    envRaw.height = 1024;
    const envRawCtx = envRaw.getContext('2d');
    if (envRawCtx) {
      const gr = envRawCtx.createLinearGradient(0, 0, 0, 1024);
      gr.addColorStop(0, '#e8eef8');
      gr.addColorStop(0.28, '#7f8da3');
      gr.addColorStop(0.48, '#232b36');
      gr.addColorStop(0.6, '#0a0d12');
      gr.addColorStop(1, '#050608');
      envRawCtx.fillStyle = gr;
      envRawCtx.fillRect(0, 0, 2048, 1024);
      envRawCtx.fillStyle = '#ffffff';
      envRawCtx.fillRect(300, 60, 1400, 110);
      envRawCtx.fillRect(100, 230, 130, 520);
      envRawCtx.fillRect(1800, 230, 110, 520);
      envRawCtx.fillRect(960, 220, 110, 300);
      envRawCtx.fillStyle = '#ff9a55';
      envRawCtx.fillRect(500, 680, 1000, 90);
    }

    const envBlur = document.createElement('canvas');
    envBlur.width = 2048;
    envBlur.height = 1024;
    const envBlurCtx = envBlur.getContext('2d');
    if (envBlurCtx) {
      envBlurCtx.filter = 'blur(14px)';
      envBlurCtx.drawImage(envRaw, 0, 0);
    }

    const envTexture = new THREE.CanvasTexture(envBlur);
    envTexture.mapping = THREE.EquirectangularReflectionMapping;
    envTexture.colorSpace = THREE.SRGBColorSpace;

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envRenderTarget = pmremGenerator.fromEquirectangular(envTexture);
    scene.environment = envRenderTarget.texture;
    envTexture.dispose();
    pmremGenerator.dispose();

    // Lighting (calibrated for modern Three.js physical units while keeping cinematic look)
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
    keyLight.position.set(-3, 5, 7);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(2048, 2048);
    Object.assign(keyLight.shadow.camera, {
      left: -4,
      right: 4,
      top: 4,
      bottom: -4,
      near: 1,
      far: 25,
    });
    keyLight.shadow.bias = -0.0004;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    scene.add(new THREE.AmbientLight(0xffffff, 0.25));

    const warm = new THREE.PointLight(0xff8a3d, 0, 9, 1);
    warm.position.set(0, -2.2, 2.2);
    scene.add(warm);

    const glint = new THREE.PointLight(0xffffff, 0, 16, 1);
    scene.add(glint);

    // Logo geometry & materials
    const S = 4.6 / D.H;
    const CX = D.W / 2;
    const CY = D.H / 2;
    const DEPTH = 0.4;
    const FLOOR = -2.42;

    const root = new THREE.Group();
    scene.add(root);

    const alu = new THREE.MeshPhysicalMaterial({
      color: 0xdfe3ea,
      metalness: 1,
      roughness: 0.17,
      clearcoat: 0.5,
      clearcoatRoughness: 0.05,
      envMapIntensity: 1.5,
    });
    const red = new THREE.MeshPhysicalMaterial({
      color: 0xc0121a,
      metalness: 0.5,
      roughness: 0.2,
      clearcoat: 1,
      clearcoatRoughness: 0.03,
      envMapIntensity: 1.3,
    });

    const p1 = new THREE.Plane();
    const p2 = new THREE.Plane();
    const q1 = new THREE.Plane();
    const q2 = new THREE.Plane();

    const clipped = (m: THREE.MeshPhysicalMaterial, a: THREE.Plane, b: THREE.Plane) => {
      const cloned = m.clone();
      cloned.clippingPlanes = [a, b];
      return cloned;
    };

    const MAT: Record<PieceKind, [THREE.MeshPhysicalMaterial, THREE.MeshPhysicalMaterial]> = {
      chev: [alu, alu.clone()],
      letter: [red, red.clone()],
      plate: [clipped(alu, p1, p2), clipped(alu, q1, q2)],
      small: [clipped(red, p1, p2), clipped(red, q1, q2)],
    };

    Object.values(MAT).forEach(([mainMat, mirrorMat]) => {
      mirrorMat.transparent = true;
      mirrorMat.opacity = 0.14;
      disposables.materials.push(mainMat, mirrorMat);
    });

    const mirrorWrap = new THREE.Group();
    mirrorWrap.scale.y = -1;
    mirrorWrap.position.y = 2 * FLOOR;
    scene.add(mirrorWrap);

    const mirrorRoot = new THREE.Group();
    mirrorWrap.add(mirrorRoot);

    const toVec2 = (arr: [number, number][]) =>
      arr.map((p) => new THREE.Vector2((p[0] - CX) * S, -(p[1] - CY) * S));

    const pieces: THREE.Mesh[] = [];
    const mirrors: THREE.Mesh[] = [];

    D.p.forEach((o) => {
      const low = o.y > 0.8 * D.H;
      const kind: PieceKind = o.t === 'red' ? (low ? 'small' : 'letter') : low ? 'plate' : 'chev';

      const sh = new THREE.Shape(toVec2(o.o));
      o.holes.forEach((h) => sh.holes.push(new THREE.Path(toVec2(h))));

      const geo = new THREE.ExtrudeGeometry(sh, {
        depth: DEPTH,
        bevelEnabled: true,
        bevelThickness: 0.045,
        bevelSize: 0.028,
        bevelSegments: 6,
        curveSegments: 10,
      });
      geo.computeBoundingBox();
      const c = new THREE.Vector3();
      geo.boundingBox?.getCenter(c);
      geo.translate(-c.x, -c.y, -c.z);
      disposables.geometries.push(geo);

      const m = new THREE.Mesh(geo, MAT[kind][0]);
      m.castShadow = true;
      m.receiveShadow = true;
      m.position.copy(c);
      m.userData = {
        kind,
        home: c.clone(),
        cx: o.x + o.w / 2,
        cy: o.y + o.h / 2,
        hh: (o.h * S) / 2,
        order: 0,
        side: 1,
        sc: new THREE.Vector3(
          (Math.random() - 0.5) * 9,
          (Math.random() - 0.3) * 6,
          (Math.random() - 0.2) * 5
        ),
        sr: new THREE.Vector3(
          Math.random() * 6 - 3,
          Math.random() * 6 - 3,
          Math.random() * 3 - 1.5
        ),
        ph: Math.random() * 6.28,
      } satisfies PieceUserData;

      root.add(m);
      pieces.push(m);

      const mm = new THREE.Mesh(geo, MAT[kind][1]);
      mirrorRoot.add(mm);
      mirrors.push(mm);
    });

    pieces
      .filter((p) => (p.userData as PieceUserData).kind === 'letter')
      .sort((a, b) => (a.userData as PieceUserData).cx - (b.userData as PieceUserData).cx)
      .forEach((p, i) => {
        (p.userData as PieceUserData).order = i;
      });

    pieces
      .filter((p) => (p.userData as PieceUserData).kind === 'chev')
      .sort((a, b) => (a.userData as PieceUserData).cy - (b.userData as PieceUserData).cy)
      .forEach((p, i) => {
        const u = p.userData as PieceUserData;
        u.order = Math.floor(i / 2);
        u.side = u.cx < CX ? -1 : 1;
      });

    // Helper texture & additive plane builders
    const createCanvasTex = (
      w: number,
      h: number,
      draw: (g: CanvasRenderingContext2D, w: number, h: number) => void
    ) => {
      const c = document.createElement('canvas');
      c.width = w;
      c.height = h;
      const g = c.getContext('2d');
      if (g) draw(g, w, h);
      const tex = new THREE.CanvasTexture(c);
      disposables.textures.push(tex);
      return tex;
    };

    const addAdditivePlane = (
      tex: THREE.CanvasTexture,
      w: number,
      h: number,
      x: number,
      y: number,
      z: number
    ) => {
      const geo = new THREE.PlaneGeometry(w, h);
      const mat = new THREE.MeshBasicMaterial({
        map: tex,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        opacity: 0,
      });
      disposables.geometries.push(geo);
      disposables.materials.push(mat);
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(x, y, z);
      scene.add(mesh);
      return mesh;
    };

    // Horizontal light streak
    const warmStreakTex = createCanvasTex(512, 64, (g, w, h) => {
      g.translate(w / 2, h / 2);
      g.scale(w / 2, h / 2);
      const r = g.createRadialGradient(0, 0, 0, 0, 0, 1);
      [
        [0, 1],
        [0.15, 0.7],
        [0.4, 0.25],
        [0.7, 0.06],
        [1, 0],
      ].forEach(([stop, alpha]) => {
        r.addColorStop(stop, `rgba(255,190,120,${alpha})`);
      });
      g.fillStyle = r;
      g.fillRect(-1, -1, 2, 2);
    });
    const streak = addAdditivePlane(warmStreakTex, 9, 0.45, 0, -1.85, 0.6);
    streak.renderOrder = 3;

    // Custom GLSL volumetric light cones
    const mkBeam = (
      src: [number, number, number],
      tgt: [number, number, number],
      rad: number,
      len: number,
      col: number
    ) => {
      const g = new THREE.ConeGeometry(rad, len, 64, 1, true);
      g.translate(0, -len / 2, 0);
      g.rotateX(-Math.PI / 2);
      const m = new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
        uniforms: {
          time: { value: 0 },
          op: { value: 0 },
          col: { value: new THREE.Color(col) },
          len: { value: len },
        },
        vertexShader: `varying vec3 vN;varying vec3 vV;varying vec3 vW;varying float vT;uniform float len;
          void main(){vT=position.z/len;vN=normalize(normalMatrix*normal);vec4 mv=modelViewMatrix*vec4(position,1.);vV=-mv.xyz;vW=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*mv;}`,
        fragmentShader: `${NOISE_GLSL}uniform float time,op;uniform vec3 col;varying vec3 vN;varying vec3 vV;varying vec3 vW;varying float vT;
          void main(){float r=abs(dot(normalize(vN),normalize(vV)));float edge=pow(r,2.4);
            float fall=pow(1.-vT,1.7)*smoothstep(0.,.06,vT);
            float n=vn(vW*.8+vec3(time*.05,-time*.04,time*.05))*.6+vn(vW*2.2-vec3(time*.09,0.,time*.06))*.4;
            float I=edge*fall*(.35+1.0*n)*op;gl_FragColor=vec4(col*I,I);}`,
      });
      disposables.geometries.push(g);
      disposables.materials.push(m);
      const mesh = new THREE.Mesh(g, m);
      mesh.position.set(src[0], src[1], src[2]);
      mesh.lookAt(tgt[0], tgt[1], tgt[2]);
      mesh.renderOrder = 1;
      scene.add(mesh);
      return mesh;
    };

    const beamObjs = [
      mkBeam([-7, 7.5, -1.5], [-0.5, -1.6, 0], 1.25, 16, 0xbcd4ff),
      mkBeam([-4.2, 8, -2.2], [0.9, -2, 0], 0.8, 16, 0xd2e2ff),
      mkBeam([-9.5, 5.5, -2.5], [-1.6, -2, 0], 1.0, 16, 0xa9c4f5),
    ];

    const sweepTarget = new THREE.Vector3(4.8, -1.2, 0.3);
    const sweepBeam = mkBeam([8, 7, 0.5], [4.8, -1.2, 0.3], 1.6, 18, 0xe8f1ff);

    const spot = new THREE.SpotLight(0xdfeaff, 0, 40, 0.3, 1, 1);
    spot.position.set(8, 7, 0.5);
    spot.target.position.copy(sweepTarget);
    scene.add(spot, spot.target);

    // Soft round particle sprite
    const dotTex = createCanvasTex(64, 64, (g) => {
      const r = g.createRadialGradient(32, 32, 0, 32, 32, 32);
      r.addColorStop(0, 'rgba(255,255,255,1)');
      r.addColorStop(0.35, 'rgba(255,255,255,0.5)');
      r.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = r;
      g.fillRect(0, 0, 64, 64);
    });

    // 220 floating dust motes
    const ND = 220;
    const dpos = new Float32Array(ND * 3);
    for (let i = 0; i < ND; i++) {
      dpos.set(
        [(Math.random() - 0.5) * 14, (Math.random() - 0.5) * 9, Math.random() * 5 - 3],
        i * 3
      );
    }
    const dgeo = new THREE.BufferGeometry();
    dgeo.setAttribute('position', new THREE.BufferAttribute(dpos, 3));
    const dmat = new THREE.PointsMaterial({
      map: dotTex,
      size: 0.07,
      color: 0xbfd0ea,
      transparent: true,
      opacity: 0.4,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    disposables.geometries.push(dgeo);
    disposables.materials.push(dmat);
    const dust = new THREE.Points(dgeo, dmat);
    scene.add(dust);

    // 500-particle spark & ember system
    const NP = 500;
    const pp = new Float32Array(NP * 3);
    const pc = new Float32Array(NP * 3);
    const pv = new Float32Array(NP * 3);
    const pl = new Float32Array(NP);
    const pm = new Float32Array(NP);
    const pg = new Float32Array(NP);
    let pi = 0;

    const pgeo = new THREE.BufferGeometry();
    pgeo.setAttribute('position', new THREE.BufferAttribute(pp, 3));
    pgeo.setAttribute('color', new THREE.BufferAttribute(pc, 3));
    const pmat = new THREE.PointsMaterial({
      map: dotTex,
      size: 0.12,
      vertexColors: true,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    disposables.geometries.push(pgeo);
    disposables.materials.push(pmat);
    const sparks = new THREE.Points(pgeo, pmat);
    scene.add(sparks);

    const emit = (
      n: number,
      x0: number,
      x1: number,
      y0: number,
      y1: number,
      z: number,
      sp: number,
      up: number,
      g: number,
      life: number
    ) => {
      for (let k = 0; k < n; k++) {
        const i = pi++ % NP;
        pp.set(
          [
            x0 + Math.random() * (x1 - x0),
            y0 + Math.random() * (y1 - y0),
            z + Math.random() * 0.5,
          ],
          i * 3
        );
        pv.set(
          [
            (Math.random() - 0.5) * sp,
            up * (0.4 + Math.random()),
            (Math.random() - 0.5) * sp * 0.5,
          ],
          i * 3
        );
        pl[i] = pm[i] = life * (0.5 + Math.random() * 0.7);
        pg[i] = g;
      }
    };

    // Interaction: mouse parallax relative to container + spring-return drag + dblclick replay
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let dragging = false;
    let lx = 0;
    let ly = 0;
    let dy = 0;
    let dx = 0;
    let mx = 0;
    let my = 0;
    let animElapsed = prefersReducedMotion ? 12 : 0;
    let firedA = prefersReducedMotion;
    let firedB = prefersReducedMotion;

    const updateMouseParallax = (clientX: number, clientY: number) => {
      const rect = container.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const nx = ((clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((clientY - rect.top) / rect.height) * 2 - 1;
      mx = Math.max(-1, Math.min(1, nx));
      my = Math.max(-1, Math.min(1, ny));
    };

    const onPointerDown = (e: PointerEvent) => {
      dragging = true;
      lx = e.clientX;
      ly = e.clientY;
      cv.style.cursor = 'grabbing';
      updateMouseParallax(e.clientX, e.clientY);
      if (e.pointerType === 'mouse') {
        try {
          cv.setPointerCapture(e.pointerId);
        } catch {
          // Ignore if capture is unavailable
        }
      }
    };

    const onCanvasPointerMove = (e: PointerEvent) => {
      updateMouseParallax(e.clientX, e.clientY);
      if (!dragging) return;
      dy += (e.clientX - lx) * 0.008;
      dx = Math.max(-0.6, Math.min(0.6, dx + (e.clientY - ly) * 0.005));
      lx = e.clientX;
      ly = e.clientY;
    };

    const onWindowPointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'mouse' && !dragging) {
        updateMouseParallax(e.clientX, e.clientY);
      }
    };

    const onPointerEnd = () => {
      dragging = false;
      cv.style.cursor = 'grab';
    };

    const onPointerLeaveContainer = () => {
      if (!dragging) {
        mx = 0;
        my = 0;
      }
    };

    const onDoubleClick = () => {
      if (prefersReducedMotion) return;
      animElapsed = 0;
      dy = 0;
      dx = 0;
      firedA = false;
      firedB = false;
      pl.fill(0);
    };

    cv.addEventListener('pointerdown', onPointerDown);
    cv.addEventListener('pointermove', onCanvasPointerMove);
    cv.addEventListener('pointerup', onPointerEnd);
    cv.addEventListener('pointercancel', onPointerEnd);
    cv.addEventListener('pointerleave', onPointerEnd);
    cv.addEventListener('dblclick', onDoubleClick);
    container.addEventListener('pointerleave', onPointerLeaveContainer);
    window.addEventListener('pointermove', onWindowPointerMove, { passive: true });

    // Responsive sizing to parent container
    let baseZ = 14.2;
    const updateSize = (w: number, h: number) => {
      const width = Math.max(1, Math.floor(w));
      const height = Math.max(1, Math.floor(h));
      renderer.setSize(width, height, false);
      const aspect = width / height;
      camera.aspect = aspect;
      baseZ = aspect < 0.75 ? 18.2 : aspect < 1 ? 16 : 14.2;
      camera.updateProjectionMatrix();
    };

    const initialRect = container.getBoundingClientRect();
    updateSize(initialRect.width || 480, initialRect.height || 480);

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width, height } = entry.contentRect;
        if (width > 0 && height > 0) {
          updateSize(width, height);
        }
      }
    });
    resizeObserver.observe(container);

    // Easing & reusable vectors for clipping planes
    const cl = (x: number) => Math.min(Math.max(x, 0), 1);
    const eo = (t: number) => 1 - Math.pow(1 - t, 4);
    const eb = (t: number) => {
      const c = 1.5;
      return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2);
    };
    const ss = (a: number, b: number, x: number) => {
      const v = cl((x - a) / (b - a));
      return v * v * (3 - 2 * v);
    };

    const dirPosX = new THREE.Vector3(1, 0, 0);
    const dirNegX = new THREE.Vector3(-1, 0, 0);

    let time = 0;
    let last = performance.now();
    let rotY = 0;
    let rotX = 0;
    let rafId = 0;
    let isVisible = true;
    let disposed = false;

    const frame = () => {
      if (disposed || !isVisible) return;
      rafId = requestAnimationFrame(frame);

      const now = performance.now();
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;

      if (!prefersReducedMotion) {
        time += dt;
        animElapsed += dt;
      }

      const t = prefersReducedMotion ? 10 : animElapsed / 1.15;

      // 1) prelude: pieces float in the dark, 2) chevrons assemble, 3) letters extrude, 4) plate wipe
      pieces.forEach((m) => {
        const u = m.userData as PieceUserData;
        const h = u.home;
        m.position.copy(h);
        m.rotation.set(0, 0, 0);
        m.scale.set(1, 1, 1);
        m.visible = true;

        if (prefersReducedMotion) return;

        if (u.kind === 'chev') {
          const e = eo(cl((t - 1.2 - u.order * 0.22) / 1.3));
          const f = 1 - e;
          m.position.x += u.sc.x * f + Math.sin(time * 0.7 + u.ph) * 0.25 * f;
          m.position.y += u.sc.y * f + Math.cos(time * 0.6 + u.ph) * 0.25 * f;
          m.position.z += u.sc.z * f;
          m.rotation.set(u.sr.x * f + time * 0.15 * f, u.sr.y * f, u.sr.z * f);
        } else if (u.kind === 'letter') {
          const ee = cl((t - 2.6 - u.order * 0.09) / 1);
          const e = eb(ee);
          const z = eo(cl((t - 2.6 - u.order * 0.09) / 1.2));
          m.scale.set(1, Math.max(0.001, e), Math.max(0.02, z));
          m.position.y -= (1 - e) * u.hh;
          m.visible = ee > 0;
        }
      });

      const w = prefersReducedMotion ? 2.6 : 2.6 * eo(cl((t - 3.8) / 0.9));
      root.updateMatrixWorld();
      p1.set(dirPosX, w).applyMatrix4(root.matrixWorld);
      p2.set(dirNegX, w).applyMatrix4(root.matrixWorld);

      // Motion & spring-return drag rotation
      const intro = ss(4, 6, t);
      if (!dragging) {
        dy *= 0.96;
        dx *= 0.96;
      }

      const targetRotY = prefersReducedMotion
        ? -0.14 + dy
        : Math.sin(time * 0.5) * 0.3 * intro + mx * 0.3 + dy;
      const targetRotX = prefersReducedMotion ? dx : my * 0.12 + dx;

      rotY += (targetRotY - rotY) * 0.06;
      rotX += (targetRotX - rotX) * 0.06;
      root.rotation.set(rotX, rotY, 0);
      root.position.y = prefersReducedMotion ? 0 : Math.sin(time) * 0.05 * intro;

      // Sync mirrored floor reflection
      mirrorRoot.position.copy(root.position);
      mirrorRoot.rotation.copy(root.rotation);
      pieces.forEach((m, i) => {
        const r = mirrors[i];
        r.position.copy(m.position);
        r.rotation.copy(m.rotation);
        r.scale.copy(m.scale);
        r.visible = m.visible;
      });
      mirrorWrap.updateMatrixWorld(true);
      q1.set(dirPosX, w).applyMatrix4(mirrorRoot.matrixWorld);
      q2.set(dirNegX, w).applyMatrix4(mirrorRoot.matrixWorld);

      // Camera dolly-in + mouse parallax
      const dollyOffset = prefersReducedMotion ? 0 : (1 - eo(cl(t / 5.4))) * 2.8;
      const camX = prefersReducedMotion ? 0 : mx * 0.5;
      const camY = prefersReducedMotion ? 0.45 : 0.45 + my * -0.2;
      camera.position.set(camX, camY, baseZ + dollyOffset);
      camera.lookAt(0, -0.35, 0);

      // Volumetric beams, sweep spotlight, floor glow & dust
      const bo = ss(0, 1.2, t) * (1 - 0.73 * ss(1.4, 3.2, t));
      beamObjs.forEach((b, i) => {
        const shaderMat = b.material as THREE.ShaderMaterial;
        shaderMat.uniforms.op.value =
          bo * (0.6 + (prefersReducedMotion ? 0 : 0.15 * Math.sin(time * 0.7 + i * 2)));
        shaderMat.uniforms.time.value = time;
      });

      const per = (t - 4.4) % 8;
      const sp = !prefersReducedMotion && t > 4.4 && per < 1.7 ? per / 1.7 : -1;
      const se = sp >= 0 ? Math.sin(Math.PI * sp) : 0;

      sweepTarget.set(4.8 - Math.max(sp, 0) * 8, -1.2, 0.3);
      sweepBeam.lookAt(sweepTarget);
      spot.target.position.copy(sweepTarget);
      const sweepShader = sweepBeam.material as THREE.ShaderMaterial;
      sweepShader.uniforms.op.value = 1.6 * se;
      sweepShader.uniforms.time.value = time;
      spot.intensity = 15 * se;

      warm.intensity = ss(2.6, 3.6, t) * 4.5;

      const streakT = cl((t - 3.7) / 1.1);
      (streak.material as THREE.MeshBasicMaterial).opacity = prefersReducedMotion
        ? 0
        : Math.sin(Math.PI * streakT) * 0.8;
      streak.position.x = -4.5 + streakT * 9;

      if (!prefersReducedMotion) {
        for (let i = 0; i < ND; i++) {
          dpos[i * 3 + 1] += dt * (0.03 + 0.02 * Math.sin(i));
          dpos[i * 3] += Math.sin(time * 0.3 + i) * dt * 0.05;
          if (dpos[i * 3 + 1] > 4.5) dpos[i * 3 + 1] = -4.5;
        }
        (dgeo.attributes.position as THREE.BufferAttribute).needsUpdate = true;

        // Sparks & embers
        if (!firedA && t > 2.45) {
          firedA = true;
          emit(70, -0.15, 0.25, -0.6, 1.4, 0.3, 3.5, 2.5, -5, 0.9);
        }
        if (!firedB && t > 3.0) {
          firedB = true;
          emit(40, -1.8, 1.8, -1.4, -1.2, 0.1, 2, 2, -1, 1.2);
        }
        if (t > 2.9) {
          const rate = t < 5.4 ? 55 : 14;
          const count = (rate * dt + (Math.random() < (rate * dt) % 1 ? 1 : 0)) | 0;
          if (count > 0) {
            emit(count, -1.8, 1.8, -1.5, -1.3, 0.1, 0.5, 0.45, 0.05, 3);
          }
        }

        for (let i = 0; i < NP; i++) {
          if (pl[i] > 0) {
            pl[i] -= dt;
            pv[i * 3 + 1] += pg[i] * dt;
            pp[i * 3] += pv[i * 3] * dt;
            pp[i * 3 + 1] += pv[i * 3 + 1] * dt;
            pp[i * 3 + 2] += pv[i * 3 + 2] * dt;
          }
          const a = pl[i] > 0 ? pl[i] / pm[i] : 0;
          pc[i * 3] = 1 * a;
          pc[i * 3 + 1] = 0.55 * a * a;
          pc[i * 3 + 2] = 0.2 * a * a * a;
        }
        (pgeo.attributes.position as THREE.BufferAttribute).needsUpdate = true;
        (pgeo.attributes.color as THREE.BufferAttribute).needsUpdate = true;
      }

      renderer.render(scene, camera);
    };

    // Pause WebGL rendering when scrolled off-screen
    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        const nextVisible = Boolean(entry?.isIntersecting);
        if (nextVisible && !isVisible) {
          isVisible = true;
          last = performance.now();
          rafId = requestAnimationFrame(frame);
        } else if (!nextVisible && isVisible) {
          isVisible = false;
          cancelAnimationFrame(rafId);
        }
      },
      { threshold: 0.05 }
    );
    intersectionObserver.observe(container);

    rafId = requestAnimationFrame(frame);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();

      cv.removeEventListener('pointerdown', onPointerDown);
      cv.removeEventListener('pointermove', onCanvasPointerMove);
      cv.removeEventListener('pointerup', onPointerEnd);
      cv.removeEventListener('pointercancel', onPointerEnd);
      cv.removeEventListener('pointerleave', onPointerEnd);
      cv.removeEventListener('dblclick', onDoubleClick);
      container.removeEventListener('pointerleave', onPointerLeaveContainer);
      window.removeEventListener('pointermove', onWindowPointerMove);

      disposables.geometries.forEach((g) => g.dispose());
      disposables.materials.forEach((m) => m.dispose());
      disposables.textures.forEach((t) => t.dispose());
      envRenderTarget.dispose();
      renderer.dispose();

      if (cv.parentNode === container) {
        container.removeChild(cv);
      }
    };
  }, []);

  if (webglFailed) {
    return (
      <div className={`flex items-center justify-center ${className}`}>
        <img
          src="/images/brand/alumtec-logo.png"
          alt="Soluciones Alumtec"
          className="max-h-72 w-auto object-contain drop-shadow-[0_24px_48px_rgba(200,20,27,0.35)]"
        />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      style={{
        maskImage:
          'radial-gradient(ellipse 68% 70% at 50% 48%, rgba(0,0,0,1) 42%, rgba(0,0,0,0) 96%)',
        WebkitMaskImage:
          'radial-gradient(ellipse 68% 70% at 50% 48%, rgba(0,0,0,1) 42%, rgba(0,0,0,0) 96%)',
      }}
      className={`relative w-full h-full bg-transparent border-0 shadow-none ${className}`}
    />
  );
}
