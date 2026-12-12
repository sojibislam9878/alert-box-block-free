import { registerBlockType, createBlock } from '@wordpress/blocks';

import './editor.scss';
import metadata from './block.json';
import Edit from './Components/Backend/Edit';
import { alertIcon } from './utils/icons';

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
