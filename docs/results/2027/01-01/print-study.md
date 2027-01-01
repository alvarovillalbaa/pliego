# Print study checks

The [offline study](../../../launch/index.html) uses the validation and rendering functions from `core.mjs` and `art.mjs` at source revision `aa14df8`. A bounded Node 24.24.0 check executed the inline code with minimal DOM substitutes and captured the generated SVG blobs in memory.

The check covered three compositions, three palettes, five sizes and three margins, or 135 combinations. For each combination, the room included the selected paper width, the print used the expected millimetre dimensions, and the captured SVG matched the printable preview without room metadata. All combinations passed.

The check provides no evidence about physical printing, color matching, native downloads, storage or deployed studio behavior. The published file allowlist and prior qualification receipts remain unchanged.
