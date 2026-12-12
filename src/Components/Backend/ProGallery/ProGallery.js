import { Modal, Button } from '@wordpress/components';
import { __ } from '@wordpress/i18n';

import ProShowcase from '../../Common/ProShowcase/ProShowcase';
import { proPricingUrl } from '../../../utils/proShowcase';

const external = { target: '_blank', rel: 'noopener noreferrer' };

/**
 * "More in Pro" gallery modal. Pictures and links only: nothing here changes
 * the block. Alert Box Block Pro is a separate plugin.
 */
const ProGallery = ( { onClose } ) => {
	const { pricingUrl = proPricingUrl } = window.alertboxblockEditor || {};

	return (
		<Modal
			title={ __( 'More in Alert Box Block Pro', 'alert-box-block' ) }
			onRequestClose={ onClose }
			className="abbProGalleryModal"
			size="large"
		>
			<p className="abbProGallery__intro">
				{ __( 'These themes and blocks come with Alert Box Block Pro, a separate plugin. They are shown here as previews only.', 'alert-box-block' ) }
			</p>

			<ProShowcase />

			<div className="abbProGallery__footer">
				<Button variant="primary" href={ pricingUrl } { ...external }>
					{ __( 'Get Alert Box Block Pro', 'alert-box-block' ) }
				</Button>
				<Button variant="tertiary" onClick={ onClose }>
					{ __( 'Close', 'alert-box-block' ) }
				</Button>
			</div>
		</Modal>
	);
};

export default ProGallery;
