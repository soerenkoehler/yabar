import { encode } from './vendor/uqr.js';

const SVG_NAMESPACE = 'http://www.w3.org/2000/svg';
const DEFAULT_ECC = 'M';
const DEFAULT_QUIET_ZONE = 4;

export const createQrCodeSvg = (text, options = {}) => {
    const ecc = options.ecc ?? DEFAULT_ECC;
    const border = options.quietZone ?? DEFAULT_QUIET_ZONE;
    const encoded = encode(text, { ecc, border });
    const size = encoded.size;

    const svg = document.createElementNS(SVG_NAMESPACE, 'svg');
    svg.setAttribute('xmlns', SVG_NAMESPACE);
    svg.setAttribute('viewBox', `0 0 ${size} ${size}`);
    svg.setAttribute('shape-rendering', 'crispEdges');
    svg.setAttribute('role', 'img');
    svg.setAttribute('aria-label', 'QR code for OneClick URL');

    const background = document.createElementNS(SVG_NAMESPACE, 'rect');
    background.setAttribute('width', String(size));
    background.setAttribute('height', String(size));
    background.setAttribute('fill', '#ffffff');
    svg.appendChild(background);

    const pathSegments = [];
    for (let row = 0; row < size; row += 1) {
        const rowData = encoded.data[row];
        for (let col = 0; col < size; col += 1) {
            if (rowData[col]) {
                pathSegments.push(`M${col},${row}h1v1h-1z`);
            }
        }
    }

    const modules = document.createElementNS(SVG_NAMESPACE, 'path');
    modules.setAttribute('fill', '#000000');
    modules.setAttribute('d', pathSegments.join(''));
    svg.appendChild(modules);

    return svg;
};
