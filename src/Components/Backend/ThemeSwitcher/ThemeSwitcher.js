import { Button, Dashicon } from "@wordpress/components";
import { useState } from "@wordpress/element";
import { __ } from "@wordpress/i18n";

import ProGallery from "../ProGallery/ProGallery";
import "./style.scss";

/**
 * Toolbar theme buttons (every one fully usable), plus a "More in Pro" button
 * that only opens the Pro preview gallery — it never changes the block.
 */
const ThemeSwitcher = ({ themes = [], value = "general", onChange = () => {} }) => {
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);

  return (
    <div className="bpl_theme_picker" style={{ display: "flex" }}>
      {themes.map((theme) => (
        <Button
          key={theme.value}
          className={`bpl_theme_picker-btn ${value === theme.value ? "active" : ""}`}
          onClick={() => onChange(theme.value)}
        >
          <span>{theme.label}</span>
        </Button>
      ))}

      <Button
        icon={<Dashicon icon="admin-appearance" />}
        variant="secondary"
        className="theme-trigger"
        onClick={() => setIsGalleryOpen(true)}
        style={{ marginLeft: "1em" }}
      >
        {__("More in Pro", "alert-box-block")}
      </Button>

      {isGalleryOpen && <ProGallery onClose={() => setIsGalleryOpen(false)} />}
    </div>
  );
};

export default ThemeSwitcher;
