import { Link, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import { Dices, Crown, Gift, Users, LogIn, User, LogOut } from "lucide-react";
import useMediaQuery from "@/hooks/use-media-query";
import { useAuthStore } from "@/store/useAuthStore";

export function Navbar() {
	const location = useLocation();
	const isMobile = useMediaQuery("(max-width: 768px)");
	const [isOpen, setIsOpen] = useState(false);
	const [isLive, setIsLive] = useState(false);
	const [viewerCount, setViewerCount] = useState<number | null>(null);
	const { user, logout } = useAuthStore();

	useEffect(() => {
		setIsOpen(false);
	}, [location, isMobile]);

	useEffect(() => {
		const fetchLiveStatus = async () => {
			try {
				const res = await fetch("https://kick.com/api/v2/channels/mmontilt");
				const data = await res.json();

				if (data.livestream) {
					setIsLive(true);
					setViewerCount(data.livestream.viewer_count);
				} else {
					setIsLive(false);
					setViewerCount(null);
				}
			} catch (err) {
				console.error("Error fetching live status", err);
			}
		};

		fetchLiveStatus();
		const interval = setInterval(fetchLiveStatus, 60000);
		return () => clearInterval(interval);
	}, []);

	const menuItems = [
		{ path: "/", name: "Home", icon: <Dices className='w-5 h-5' /> },
		{
			path: "/leaderboard",
			name: "Leaderboard",
			icon: <Crown className='w-5 h-5' />,
		},
		{
			path: "/slot-calls",
			name: "Slot Calls",
			icon: <Users className='w-5 h-5' />,
		},
		{
			path: "/giveaways",
			name: "Giveaways",
			icon: <Gift className='w-5 h-5' />,
		},
	];

	return (
		<nav className='sticky top-0 z-50 bg-[#000101] border-b border-[#f9b91f] shadow-lg'>
			<div className='container flex items-center justify-between px-6 py-4 mx-auto'>
				{/* Logo */}
				<Link to='/' className='flex items-center space-x-3 select-none'>
					<img
						src='https://i.ibb.co/MbXw5H0/e6ee1507-00f9-49c0-8d90-8ef4334b85aa-fullsize.webp'
						alt='Logo'
						className='w-10 h-10 rounded-full border-2 border-[#f9b91f] shadow-md object-cover'
					/>
					<span className='text-2xl font-extrabold italic tracking-wide text-[#f9b91f]'>
						MM<span className='text-[#087ee9]'>OT</span>
					</span>
				</Link>

				{/* Desktop Menu */}
				{!isMobile && (
					<div className='flex items-center space-x-8'>
						<ul className='flex space-x-6 font-semibold text-[#fefde0]'>
							{menuItems.map((item) => (
								<li key={item.path}>
									<Link
										to={item.path}
										className={`flex items-center space-x-2 text-lg px-3 py-1 rounded-xl transition-all duration-300
                      ${
												location.pathname === item.path
													? "bg-[#f9b91f] text-[#000101] shadow-md"
													: "hover:text-[#f9b91f] hover:scale-105"
											}`}
									>
										{item.icon}
										<span>{item.name}</span>
									</Link>
								</li>
							))}
						</ul>

						{/* User Controls */}
						<div className='flex items-center space-x-4'>
							{user ? (
								<>
									<Link
										to='/profile'
										className='flex items-center space-x-2 text-[#fefde0] hover:text-[#f9b91f]'
									>
										<User className='w-5 h-5' />
										<span>{user.username}</span>
									</Link>
									<button
										onClick={logout}
										className='flex items-center space-x-2 px-4 py-1.5 rounded-xl bg-[#f9b91f] hover:bg-[#ff2b10] hover:text-[#fefde0] text-[#000101] font-semibold transition'
									>
										<LogOut className='w-5 h-5' />
										Logout
									</button>
								</>
							) : (
								<>
									<Link
										to='/login'
										className='flex items-center space-x-2 px-4 py-1.5 rounded-xl bg-[#087ee9] hover:bg-[#f9b91f] text-[#fefde0] font-semibold transition'
									>
										<LogIn className='w-5 h-5' />
										Login
									</Link>
									<Link
										to='/signup'
										className='text-[#fefde0] font-semibold hover:text-[#f9b91f] transition'
									>
										Sign Up
									</Link>
								</>
							)}
						</div>
					</div>
				)}

				{/* Live Status */}
				<div
					className={`ml-6 px-4 py-1 rounded-full text-sm font-bold select-none
            ${
							isLive
								? "bg-[#ff2b10] text-[#fefde0] shadow-md animate-pulse"
								: "bg-[#f9b91f]/20 text-[#f9b91f]"
						}`}
				>
					{isLive ? (
						<>
							<span role='img' aria-label='Live'>
								🔴
							</span>{" "}
							LIVE {viewerCount !== null ? `(${viewerCount})` : ""}
						</>
					) : (
						"Offline"
					)}
				</div>

				{/* Mobile Menu Button */}
				{isMobile && (
					<button
						onClick={() => setIsOpen(!isOpen)}
						aria-label='Toggle menu'
						aria-expanded={isOpen}
						className='relative z-50 w-8 h-8 flex flex-col justify-center items-center gap-1.5 focus:outline-none'
					>
						<span
							className={`block w-8 h-1 bg-[#f9b91f] rounded transition-transform duration-300 ${
								isOpen ? "rotate-45 translate-y-2" : ""
							}`}
						/>
						<span
							className={`block w-8 h-1 bg-[#f9b91f] rounded transition-opacity duration-300 ${
								isOpen ? "opacity-0" : "opacity-100"
							}`}
						/>
						<span
							className={`block w-8 h-1 bg-[#f9b91f] rounded transition-transform duration-300 ${
								isOpen ? "-rotate-45 -translate-y-2" : ""
							}`}
						/>
					</button>
				)}
			</div>

			{/* Mobile Menu */}
			{isMobile && (
				<div
					className={`fixed inset-0 bg-[#000101]/80 backdrop-blur-sm z-40 transition-opacity duration-300 ${
						isOpen
							? "opacity-100 pointer-events-auto"
							: "opacity-0 pointer-events-none"
					}`}
					onClick={() => setIsOpen(false)}
				>
					<div
						className={`absolute top-0 right-0 w-64 bg-[#000101] h-full shadow-lg py-6 px-6 flex flex-col space-y-6 transform transition-transform duration-300 ${
							isOpen ? "translate-x-0" : "translate-x-full"
						}`}
						onClick={(e) => e.stopPropagation()}
					>
						<ul className='flex flex-col space-y-4 font-semibold text-[#fefde0]'>
							{menuItems.map((item) => (
								<li key={item.path}>
									<Link
										to={item.path}
										onClick={() => setIsOpen(false)}
										className={`flex items-center space-x-3 text-lg px-2 py-2 rounded-xl transition-colors ${
											location.pathname === item.path
												? "bg-[#f9b91f] text-[#000101]"
												: "hover:text-[#f9b91f]"
										}`}
									>
										{item.icon}
										<span>{item.name}</span>
									</Link>
								</li>
							))}
						</ul>

						<div className='mt-auto space-y-4'>
							{user ? (
								<>
									<Link
										to='/profile'
										onClick={() => setIsOpen(false)}
										className='flex items-center space-x-3 text-[#fefde0] hover:text-[#f9b91f]'
									>
										<User className='w-6 h-6' />
										<span>{user.username}</span>
									</Link>
									<button
										onClick={() => {
											logout();
											setIsOpen(false);
										}}
										className='w-full bg-[#f9b91f] hover:bg-[#ff2b10] text-[#000101] py-2 rounded-xl font-semibold transition'
									>
										<LogOut className='inline w-5 h-5 mr-2' />
										Logout
									</button>
								</>
							) : (
								<>
									<Link
										to='/login'
										onClick={() => setIsOpen(false)}
										className='flex items-center space-x-3 bg-[#087ee9] hover:bg-[#f9b91f] text-[#fefde0] py-2 px-4 rounded-xl font-semibold transition'
									>
										<LogIn className='w-5 h-5' />
										<span>Login</span>
									</Link>
									<Link
										to='/signup'
										onClick={() => setIsOpen(false)}
										className='block text-center text-[#fefde0] font-semibold hover:text-[#f9b91f] transition'
									>
										Sign Up
									</Link>
								</>
							)}
						</div>
					</div>
				</div>
			)}
		</nav>
	);
}
