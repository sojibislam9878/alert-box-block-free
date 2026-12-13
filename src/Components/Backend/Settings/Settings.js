import { __ } from "@wordpress/i18n";
import {
  AlignmentToolbar,
  BlockControls,
  InspectorControls,
} from "@wordpress/block-editor";
import {
  PanelBody,
  ToggleControl,
  __experimentalUnitControl as UnitControl,
  SelectControl,
  PanelRow,
  Notice,
  __experimentalInputControl as InputControl,
} from "@wordpress/components";

import {
  Label,
  ColorsControl,
  Typography,
  HelpPanel,
  BBlocksAds,
  IconLibrary,
} from "../../Common/bpl";
import ProCard from "../ProCard/ProCard";
import {
  BorderControl,
  ShadowControl,
  SpaceControl,
} from "../../../../../bpl-tools/Components/Deprecated";
import {
  pxUnit,
  perUnit,
  emUnit,
} from "../../../../../bpl-tools/utils/options";

import { types } from "../../../utils/options";
import { typeValues } from "../../../utils/functions";
import { themes, themeValuesList } from "../ThemeSwitcher/themes";
import ThemeSwitcher from "../ThemeSwitcher/ThemeSwitcher";

const Settings = ({ attributes, setAttributes }) => {

  const {
    type,
    width,
    alignment,
    textAlign,
    icon,
    isDismiss,
    typography,
    colors,
    padding,
    border,
    shadow,
    message,
  } = attributes;

  // An alert saved with a theme this plugin does not have is shown with the
  // basic layout; say so, and let the user pick one of the themes below.
  const isUnknownType = !themeValuesList.includes(type);

  return (
    <>
      <InspectorControls>
        {/* Scope for the shared bpl-tools spacing classes (.mt10 …): the build prefixes them with
            .alertboxblock-ui so they never style other plugins (see ScopeSharedCSS in webpack.config.js). */}
        <div className="alertboxblock-ui">
        <div className="bPlInspectorInfo">
          <BBlocksAds />
        </div>

        <HelpPanel
          slug="alert-box-block"
          docsLink="https://bblockswp.com/docs/alert-block"
        />

        <PanelBody
          className="bPlPanelBody"
          title={__("Layout", "alert-box-block")}
        >
          <PanelRow>
            <Label className="">{__("Type:", "alert-box-block")}</Label>
            <SelectControl
              value={isUnknownType ? "" : type}
              onChange={(val) =>
                setAttributes({ type: val, ...typeValues(val, border, shadow) })
              }
              options={isUnknownType ? [{ label: __("— Select a theme —", "alert-box-block"), value: "" }, ...types] : types}
            />
          </PanelRow>
          <small>
            {__(
              "Some settings may change when type will be changed.",
              "alert-box-block",
            )}
          </small>
          {isUnknownType && (
            <Notice status="info" isDismissible={false} className="mt10">
              {__(
                "This alert was saved with a theme this plugin does not include, so it is shown with the basic layout. Choose a theme to restyle it.",
                "alert-box-block",
              )}
            </Notice>
          )}

          <UnitControl
            className="mt20"
            label={__("Width:", "alert-box-block")}
            labelPosition="left"
            value={width}
            onChange={(val) => setAttributes({ width: val })}
            units={[pxUnit(), perUnit(), emUnit()]}
          />
          <small>{__("Keep width 0, to auto width.", "alert-box-block")}</small>

          <IconLibrary
            className="mt20"
            label={__("Icon Library", "alert-box-block")}
            value={icon.svg}
            onChange={(val) => setAttributes({ icon: { svg: val } })}
          />

          <ToggleControl
            className="mt20"
            label={__("Alert Dismissible?", "alert-box-block")}
            checked={isDismiss}
            onChange={(val) => setAttributes({ isDismiss: val })}
          />
          <InputControl
            className="mt10"
            label={__("Message", "alert-box-block")}
            placeholder={__("message...", "alert-box-block")}
            value={message}
            onChange={(val) => setAttributes({ message: val })}
          />
        </PanelBody>

        <PanelBody
          className="bPlPanelBody"
          title={__("Style", "alert-box-block")}
          initialOpen={false}
        >
          <Typography
            label={__("Typography:", "alert-box-block")}
            value={typography}
            onChange={(val) => setAttributes({ typography: val })}
            defaults={{ fontSize: { desktop: 25, tablet: 22, mobile: 20 } }}
          />

          <ColorsControl
            value={colors}
            onChange={(val) => setAttributes({ colors: val })}
            defaults={{ color: "#333", bg: "#fff" }}
          />

          <SpaceControl
            className="mt20"
            label={__("Padding:", "alert-box-block")}
            value={padding}
            onChange={(val) => setAttributes({ padding: val })}
            defaults={{ vertical: "15px", horizontal: "15px" }}
          />

          <BorderControl
            label={__("Border:", "alert-box-block")}
            value={border}
            onChange={(val) => setAttributes({ border: val })}
            defaults={{ width: "2px", color: "#333", radius: "8px" }}
          />

          <ShadowControl
            label={__("Shadow:", "alert-box-block")}
            value={shadow}
            onChange={(val) => setAttributes({ shadow: val })}
          />
        </PanelBody>

        <ProCard />
        </div>
      </InspectorControls>

      <BlockControls>
        <AlignmentToolbar
          value={alignment}
          onChange={(val) => setAttributes({ alignment: val })}
          describedBy={__("Alert Box Alignment", "alert-box-block")}
          alignmentControls={[
            {
              title: __("Alert Box in left", "alert-box-block"),
              align: "left",
              icon: "align-left",
            },
            {
              title: __("Alert Box in center", "alert-box-block"),
              align: "center",
              icon: "align-center",
            },
            {
              title: __("Alert Box in right", "alert-box-block"),
              align: "right",
              icon: "align-right",
            },
          ]}
        />

        <AlignmentToolbar
          value={textAlign}
          onChange={(val) => setAttributes({ textAlign: val })}
        />
        <ThemeSwitcher
          themes={themes}
          value={type}
          onChange={(val) =>
            setAttributes({ type: val, ...typeValues(val, border, shadow) })
          }
        />
      </BlockControls>

    </>
  );
};
export default Settings;
