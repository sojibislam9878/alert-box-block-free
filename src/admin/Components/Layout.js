import { Outlet, Link, useLocation } from 'react-router-dom';
import { __ } from '@wordpress/i18n';

// The free plugin's header: "Upgrade Pro" goes to the local Pricing tab.
import Header from '../../../../bpl-tools/Admin/Header/Free';

// A function, so the labels are translated when the page renders (after translations load).
const getNavigation = () => [
	{ name: __('Welcome', 'alert-box-block'), href: '/welcome' },
	{ name: __('Blocks', 'alert-box-block'), href: '/blocks' },
	{ name: __('Pro Features', 'alert-box-block'), href: '/pro-features' },
	{ name: __('Pricing', 'alert-box-block'), href: '/pricing' },
	{ name: __('Feature Comparison', 'alert-box-block'), href: '/feature-comparison' },
	{ name: __('Settings', 'alert-box-block'), href: '/settings' },
];

const Layout = (props) => {
	const location = useLocation();

	return <div className='bPlDashboard'>
		<Header {...props}>
			<nav className='bPlDashboardNav'>
				{getNavigation().map((item) => <Link
					key={item.href}
					to={item.href}
					className={`navLink ${location.pathname === item.href ? 'active' : ''}`}
				>
					{item.name}
				</Link>)}
			</nav>
		</Header>

		<main className='bPlDashboardMain'>
			<Outlet />
		</main>
	</div>
}
export default Layout;
