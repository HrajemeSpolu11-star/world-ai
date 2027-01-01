// Static late-evening WORLD lighting. R28 rmgen environment setters, not a time cycle.
function applyWorldDusk()
{
    setSunColor(0.48, 0.36, 0.29);
    setSunElevation(0.28);
    setSunRotation(-0.91);
    setAmbientColor(0.22, 0.27, 0.39);
    setFogColor(0.24, 0.29, 0.39);
    setFogFactor(0.16);
    setFogThickness(0.18);
    setWaterColor(0.12, 0.22, 0.31);
    setWaterTint(0.10, 0.21, 0.30);
    setPPBrightness(0.50);
    setPPContrast(0.53);
    setPPSaturation(0.52);
    // R28 skips bloom when the post-processing effect is default.
    // HDR is optional at runtime according to the user's graphics settings.
    setPPEffect("hdr");
    setPPBloom(0.65);
}

// Day baseline for the presentation clock, including stock R28 fallback.
function applyWorldDaylight(){
 applyWorldDusk();
 setSunColor(.94,.88,.76);
 setSunElevation(.82);
 setAmbientColor(.44,.49,.56);
 setFogColor(.50,.56,.65);
 setFogFactor(.08);
 setFogThickness(.12);
 setPPBloom(.72);
}
