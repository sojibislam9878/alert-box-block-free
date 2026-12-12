/**
 * The bpl-tools controls this plugin uses, imported by file path.
 *
 * Importing the bpl-tools `Components` index pulls in every
 * control it ships (Ace code editor, dnd-kit, …) — ~2 MB per block bundle.
 * Import from here instead. IconLibrary carries ~3 MB of icon JSON, so it is
 * lazy-loaded: one async chunk shared by every block, fetched only when the
 * icon picker is shown.
 */
import { lazy, Suspense } from 'react';
import { Spinner } from '@wordpress/components';

// Global editor styles the bpl-tools index would otherwise add (block icon color, etc.).
import '../../../../bpl-tools/Components/style.scss';

export { default as Label } from '../../../../bpl-tools/Components/Label/Label';
export { default as BtnGroup } from '../../../../bpl-tools/Components/BtnGroup/BtnGroup';
export { ColorControl } from '../../../../bpl-tools/Components/ColorControl/ColorControl';
export { default as ColorsControl } from '../../../../bpl-tools/Components/ColorsControl/ColorsControl';
export { default as Typography } from '../../../../bpl-tools/Components/Typography/Typography';
export { default as HelpPanel } from '../../../../bpl-tools/Components/HelpPanel/HelpPanel';
export { default as Notice } from '../../../../bpl-tools/Components/Notice';
export { default as BBlocksAds } from '../../../../bpl-tools/Components/Utility/BBlocksAds';
export { InlineMediaUpload } from '../../../../bpl-tools/Components/MediaControl/MediaControl';

export { default as Background } from '../../../../bpl-tools/Components/Background/Background';
export { default as BoxControl } from '../../../../bpl-tools/Components/BoxControl/BoxControl';
export { default as ShadowControl } from '../../../../bpl-tools/Components/ShadowControl/ShadowControl';
export { default as BButtonGroup } from '../../../../bpl-tools/Components/BButtonGroup/BButtonGroup';
export { default as Device } from '../../../../bpl-tools/Components/Device/Device';
export { default as ItemsPanel } from '../../../../bpl-tools/Components/ItemsPanel/ItemsPanel';
export { InlineDetailMediaUpload } from '../../../../bpl-tools/Components/MediaControl/MediaControl';

export { updateData, tabController } from '../../../../bpl-tools/utils/functions';
export { pxUnit, perUnit, emUnit, remUnit } from '../../../../bpl-tools/utils/options';

const LazyIconLibrary = lazy( () => import( /* webpackChunkName: "icon-library" */ '../../../../bpl-tools/Components/IconLibrary/IconLibrary' ) );

export const IconLibrary = ( props ) => <Suspense fallback={ <Spinner /> }>
	<LazyIconLibrary { ...props } />
</Suspense>;
