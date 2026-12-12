import { Outlet, Link, useLocation } from 'react-router-dom';

// The free plugin's header: "Upgrade Pro" goes to the local Pricing tab.
import Header from '../../../../bpl-tools/Admin/Header/Free';

const navigation = [
	{ name: 'Welcome', href: '/welcome' },
	{ name: 'Blocks', href: '/blocks' },
	{ name: 'Pro Features', href: '/pro-features' },
	{ name: 'Pricing', href: '/pricing' },
	{ name: 'Feature Comparison', href: '/feature-comparison' },
];

const Layout = (props) => {
	const location = useLocation();

	return <div className='bPlDashboard'>
		<Header {...props}>
			<nav className='bPlDashboardNav'>
				{navigation.map((item) => <Link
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
