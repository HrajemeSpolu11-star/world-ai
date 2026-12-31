// World visual-only background override; R28 MainMenuPage still owns the menu.
export class BackgroundHandler
{
    constructor(layers)
    {
        this.backgrounds = Engine.GetGUIObjectByName("backgrounds");
        this.background = Engine.GetGUIObjectByName("background[0]");
        this.background.sprite = "WorldFantasyBackground";
        this.background.z = 0;
        this.background.hidden = false;
        this.backgrounds.onWindowResized = this.resize.bind(this);
        this.resize();
        // The GUI may not have computed the viewport during construction.
        this.backgrounds.onTick = () => {
            if (this.resize())
                delete this.backgrounds.onTick;
        };
    }

    resize()
    {
        const size = this.backgrounds.getComputedSize();
        const width = size.right - size.left;
        const height = size.bottom - size.top;
        if (width <= 0 || height <= 0)
            return false;
        const ratio = 1672 / 941;
        const w = Math.max(width, height * ratio);
        const h = Math.max(height, width / ratio);
        this.background.size = {
            "left": (width - w) / 2,
            "top": (height - h) / 2,
            "right": (width + w) / 2,
            "bottom": (height + h) / 2
        };
        return true;
    }
}
