import { registerPlugin } from '@wordpress/plugins';
import { PluginDocumentSettingPanel as EditorPanel } from '@wordpress/editor';
import { PluginDocumentSettingPanel as EditPostPanel } from '@wordpress/edit-post';
import { useEffect } from 'react';
import { dispatch, select as selectStore, useSelect } from '@wordpress/data';
import { __ } from '@wordpress/i18n';

import './promo.scss';
import ProPromo from './ProPromo';

// WordPress 6.6+ ships the panel slot in @wordpress/editor; older versions only in edit-post.
const DocumentPanel = EditorPanel || EditPostPanel;

const PLUGIN = 'alertboxblock-pro-promo';
// The id the editor stores panel open/closed state under: `${ plugin }/${ panel }`.
const PANEL_ID = `${ PLUGIN }/${ PLUGIN }`;

// Document panels start closed unless the editor's saved state says otherwise
// (`initialOpen` is ignored). Ours is opened once, the first time a user sees it;
// after that the editor's saved open/closed state is respected.
const SHOWN_KEY = 'alertboxblockProPromoShown';

// Remembered in the user's editor preferences (saved per user by WordPress), with
// localStorage as a fallback where the preferences store isn't available.
const wasShown = () => {
	const prefs = selectStore( 'core/preferences' );
	if ( prefs?.get?.( 'alertboxblock', SHOWN_KEY ) ) {
		return true;
	}
	try {
		return '1' === window.localStorage.getItem( SHOWN_KEY );
	} catch ( e ) {
		return false;
	}
};

const markShown = () => {
	dispatch( 'core/preferences' )?.set?.( 'alertboxblock', SHOWN_KEY, true );
	try {
		window.localStorage.setItem( SHOWN_KEY, '1' );
	} catch ( e ) {
		// Storage blocked: the preference set above still applies.
	}
};

const openPanelOnce = () => {
	if ( wasShown() ) {
		return;
	}
	markShown();

	for ( const store of [ 'core/editor', 'core/edit-post' ] ) {
		const sel = selectStore( store );
		if ( sel?.isEditorPanelOpened && dispatch( store )?.toggleEditorPanelOpened ) {
			if ( ! sel.isEditorPanelOpened( PANEL_ID ) ) {
				dispatch( store ).toggleEditorPanelOpened( PANEL_ID );
			}
			return;
		}
	}
};

/**
 * "More in Pro" sidebar panel of the Alert Box shortcode editor (loaded by
 * PHP — AlertBoxBlock_Enqueue — on the alert-box-block post type, for users who can
 * install plugins). Informational only: previews and links to Alert Box
 * Block Pro, a separate plugin. The post-type check here is a second guard.
 */
const ShortcodePanel = () => {
	const postType = useSelect( ( select ) => select( 'core/editor' )?.getCurrentPostType?.(), [] );
	const isOurs = !! DocumentPanel && 'alert-box-block' === postType;

	useEffect( () => {
		if ( isOurs ) {
			openPanelOnce();
		}
	}, [ isOurs ] );

	if ( ! isOurs ) {
		return null;
	}

	return (
		<DocumentPanel name={ PLUGIN } title={ __( 'More in Alert Box Pro', 'alert-box-block' ) } className="abbPromoPanel">
			<ProPromo links={ window.alertboxblockPromo || {} } />
		</DocumentPanel>
	);
};

registerPlugin( PLUGIN, { render: ShortcodePanel, icon: null } );
