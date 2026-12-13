import { registerBlockType, createBlock } from '@wordpress/blocks';

import './editor.scss';
import metadata from './block.json';
import Edit from './Components/Backend/Edit';
import { alertIcon } from './utils/icons';

import { setGoogleFonts } from '../../bpl-tools/utils/googleFonts';

// Google Fonts follow the "Allow Google Fonts" setting (Alert Box → Help & Demos → Settings):
// off on new sites, turned on by an administrator, or once by the update for sites that already
// used a Google font (includes/GoogleFonts.php). While it is off, nothing is requested from Google and the
// Typography control shows a note with a link to the setting (for users who can change it).
const googleFonts = window.alertboxblockEditor?.googleFonts || {};
setGoogleFonts( { enabled: true === googleFonts.enabled, settingsUrl: googleFonts.settingsUrl || '' } );

registerBlockType(metadata, {
	icon: alertIcon,

	transforms: {
		from: [
			{
				type: 'block', blocks: ['core/paragraph'], transform: ({ content, align }) => {
					return createBlock('abb/alert-box', { message: content, textAlign: align });
				}
			},
			{
				type: 'block', blocks: ['core/heading'], transform: ({ content, textAlign }) => {
					return createBlock('abb/alert-box', { message: content, textAlign });
				}
			},
			{ type: 'prefix', prefix: 'alert', transform: () => createBlock('abb/alert-box') }
		],

		to: [
			{
				type: 'block', blocks: ['core/paragraph'], isMatch: ({ message }) => {
					if (message) return true;
					return false;
				}, transform: ({ message, textAlign }) => {
					return createBlock('core/paragraph', { content: message, align: textAlign });
				}
			},
			{
				type: 'block', blocks: ['core/heading'], isMatch: ({ message }) => {
					if (message) return true;
					return false;
				}, transform: ({ message, textAlign }) => {
					return createBlock('core/heading', { content: message, textAlign });
				}
			}
		]
	},

	// Build in Functions
	edit: Edit,

	save: () => null
});
