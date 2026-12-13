import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// The Base components render plan data the plugin already has: nothing is requested from
// the bPlugins API, and buy buttons open the Freemius hosted checkout in a new tab.
import PricingBase from '../../../../bpl-tools/Admin/Pricing/Base';
import FeatureCompareBase from '../../../../bpl-tools/Admin/FeatureCompare/Base';

import Layout from './Layout';
import Welcome from './Welcome';
import Blocks from './Blocks';
import ProFeatures from './ProFeatures';
import Settings from './Settings';
import { pricingInfo, proProduct, featureCompareInfo } from '../utils/data';

const App = (props) => (
	<Router>
		<Routes>
			<Route path='/' element={<Layout {...props} />}>
				<Route index element={<Welcome {...props} />} />

				<Route path='welcome' element={<Welcome {...props} />} />

				<Route path='blocks' element={<Blocks {...props} />} />

				{/* The Blocks page lists every live demo as a new-tab link; the old Demos tab goes there. */}
				<Route path='demos' element={<Navigate to='/blocks' replace />} />

				<Route path='pro-features' element={<ProFeatures {...props} />} />

				<Route path='pricing' element={<PricingBase pricingInfo={pricingInfo} options={{}} product={proProduct} />} />

				<Route path='feature-comparison' element={<FeatureCompareBase {...props} {...featureCompareInfo} plans={['free', 'pro']} product={proProduct} />} />

				<Route path='settings' element={<Settings {...props} />} />

				<Route path='*' element={<Navigate to='/welcome' replace />} />
			</Route>
		</Routes>
	</Router>
);
export default App;
