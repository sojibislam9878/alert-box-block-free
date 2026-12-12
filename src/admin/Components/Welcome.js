import { Overview, GettingStarted, Changelog, Info } from '../../../../bpl-tools/Admin/Welcome';
// The page layout CSS (.heroRow two columns, .contentRow). Imported here on purpose: bpl-tools
// marks its index.js files side-effect free, so importing only the named parts above
// makes webpack skip Welcome/index.js and the style.scss it imports.
import '../../../../bpl-tools/Admin/Welcome/style.scss';
import ProAds from './ProAds';

/**
 * Welcome page — the shared bPlugins V4 Welcome layout (hero + Getting Started,
 * Changelog + the "More in Pro" card, help cards).
 */
const Welcome = (props) => {
	const { gettingStarted, pages, changelogsLimit, changelogsReadMoreLabel } = props;
	const hasTabs = gettingStarted?.tabs?.length > 0;

	return (
		<div className="bPlDashboardWelcome">
			<div className={`heroRow ${hasTabs ? '' : 'singleCol'}`}>
				<Overview {...props} />

				{hasTabs && <GettingStarted {...gettingStarted} pages={pages} />}
			</div>

			<div className="contentRow">
				<Changelog {...props} limit={changelogsLimit} loadMoreLabel={changelogsReadMoreLabel} />

				<ProAds {...props} />
			</div>

			<Info {...props} />
		</div>
	);
};

export default Welcome;
