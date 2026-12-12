import { useEffect } from 'react';
import { __ } from '@wordpress/i18n';
import { RichText, useBlockProps } from '@wordpress/block-editor';
import { Tooltip } from '@wordpress/components';

import { tabController } from '../../../../bpl-tools/utils/functions';
import { sanitizeSVG } from '../../../../bpl-tools/utils/common';

import Settings from './Settings/Settings';
import Style from '../Common/Style';
import { prefix } from '../../utils/data';
import FrontShortCode from '../Common/FrontShortCode/FrontShortCode';

const Edit = props => {
	const { attributes, setAttributes, clientId, isSelected } = props;
	const { message, icon, isDismiss } = attributes;

	useEffect(() => tabController(), [isSelected]);

	const id = `${prefix}-${clientId}`;

	return (
		<>
			<Settings attributes={attributes} setAttributes={setAttributes} />

			<FrontShortCode />

			<div {...useBlockProps()} id={id}>
				<Style attributes={attributes} id={id} />

				<div className={prefix}>
					<div className="alert">
						{icon?.svg ? (
							<span
								className="alertIcon"
								dangerouslySetInnerHTML={{ __html: sanitizeSVG(icon.svg) }}
							/>
						) : icon?.class ? (
							<i className={`alertIcon ${icon?.class}`} />
						) : null}

						<RichText
							className="alertMessage"
							tagName="span"
							value={message}
							onChange={(val) => setAttributes({ message: val })}
							placeholder={__("Alert Message", "alert-box-block")}
							inlineToolbar
						/>

						{isDismiss && (
							<Tooltip
								text={__("Hide will only work in frontend", "alert-box-block")}
								placement="top"
								position="top"
							>
								<svg
									xmlns="http://www.w3.org/2000/svg"
									viewBox="0 0 640 640"
									className="alertClose"
								>
									<path d="m320 640c176.8 0 320-143.3 320-320 0-176.8-143.3-320-320-320-176.8 0-320 143.3-320 320 0 176.8 143.3 320 320 320zm-111.3-431.3c11.8-11.7 30.8-11.7 42.4 0.1l68.8 68.7 68.7-68.7c11.8-11.8 30.8-11.8 42.4 0 11.6 11.7 11.8 30.7 0 42.3l-68.8 68.8 68.8 68.7c11.8 11.8 11.8 30.8 0 42.4-11.8 11.6-30.8 11.8-42.4 0l-68.7-68.7-68.8 68.7c-11.7 11.8-30.7 11.8-42.4 0-11.6-11.7-11.7-30.7 0-42.4l68.8-68.7-68.8-68.8c-11.7-11.7-11.7-30.7 0-42.3z" />
								</svg>
							</Tooltip>
						)}
					</div>
				</div>
			</div>
		</>
	);
};
export default Edit;
