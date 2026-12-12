import { getColorsCSS, getBorderCSS, getShadowCSS, getSpaceCSS, getTypoCSS, isValidCSS } from '../../../../bpl-tools/utils/getCSS';

import { prefix } from '../../utils/data';
import { cssDeep, cssLength, cssTypography, oneOf } from '../../utils/cssSafe';

const Style = ({ attributes, id }) => {
	const { icon } = attributes;

	// Every value below is printed into <style>: clean it first (see utils/cssSafe.js).
	const width = cssLength( attributes.width, 'auto' );
	const alignment = oneOf( attributes.alignment, [ 'left', 'center', 'right' ], 'center' );
	const textAlign = oneOf( attributes.textAlign, [ 'left', 'center', 'right', 'justify', 'start', 'end' ], 'center' );
	const typography = cssTypography( attributes.typography );
	const colors = cssDeep( attributes.colors );
	const padding = cssDeep( attributes.padding );
	const border = cssDeep( attributes.border );
	const shadow = cssDeep( attributes.shadow );

	const isSVG = Boolean(icon?.svg);

	const mainAlertSl = `#${id} .${prefix}`;
	const alertSl = `${mainAlertSl} .alert`;
	const iconSl = `${alertSl} .alertIcon`;

	return (
    <style
      dangerouslySetInnerHTML={{
        __html: `
		${getTypoCSS("", typography)?.googleFontLink}
		${getTypoCSS(alertSl, typography)?.styles}

		${alertSl}{
			justify-content: ${
        "left" === alignment
          ? "flex-start"
          : "right" === alignment
          ? "flex-end"
          : "center"
      };
		}
		${alertSl}{
			text-align: ${textAlign};
			width: ${["0px", "0%", "0em"].includes(width) ? "auto" : width};
			${getColorsCSS(colors)}
			padding: ${getSpaceCSS(padding)};
			${getBorderCSS(border)}
			box-shadow: ${getShadowCSS(shadow)};
		}
		${iconSl}{
			${!isSVG ? isValidCSS("font-size", typography?.fontSize?.desktop) : ""}
			${isSVG ? isValidCSS("width", typography?.fontSize?.desktop) : ""}
			${isSVG ? isValidCSS("height", typography?.fontSize?.desktop) : ""}
			${isValidCSS("color", colors?.color)}
		}
		@media (max-width: 768px) {
			${iconSl}{
				${!isSVG ? isValidCSS("font-size", typography?.fontSize?.tablet) : ""}
				${isSVG ? isValidCSS("width", typography?.fontSize?.tablet) : ""}
				${isSVG ? isValidCSS("height", typography?.fontSize?.tablet) : ""}
			}
		}
		@media (max-width: 576px) {
			${iconSl}{
				${!isSVG ? isValidCSS("font-size", typography?.fontSize?.mobile) : ""}
				${isSVG ? isValidCSS("width", typography?.fontSize?.mobile) : ""}
				${isSVG ? isValidCSS("height", typography?.fontSize?.mobile) : ""}
			}
		}

		`.replace(/\s+/g, " "),
      }}
    />
  );
}
export default Style;