import { useEffect, useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { LeaderboardTable } from "@/components/LeaderboardTable";
import { Link } from "react-router-dom";
import { Dices, Crown, Gift, Users, ArrowRight } from "lucide-react";
import { useLeaderboardStore } from "@/store/useLeaderboardStore";
import GraphicalBackground from "@/components/GraphicalBackground";

// Brand Colors
const COLORS = {
	dark: "#000101",
	gold: "#f9b91f",
	red: "#ff2b10",
	light: "#fefde0",
	blue: "#087ee9",
};

const HomePage = () => {
	const { leaderboard, fetchLeaderboard } = useLeaderboardStore();
	const topLeaderboard = Array.isArray(leaderboard)
		? leaderboard.slice(0, 5)
		: [];

	const [timeLeft, setTimeLeft] = useState("");
	const now = new Date();
	const monthEndDate = new Date(now.getFullYear(), now.getMonth() + 1, 0);
	monthEndDate.setHours(23, 59, 59, 999);
	const monthEndISO = monthEndDate.toISOString();

	useEffect(() => {
		if (!leaderboard || leaderboard.length === 0) fetchLeaderboard();
	}, [leaderboard, fetchLeaderboard]);

	useEffect(() => {
		const interval = setInterval(() => {
			const now = new Date();
			const end = new Date(monthEndISO);
			const diff = end.getTime() - now.getTime();
			if (diff <= 0) {
				setTimeLeft("00d : 00h : 00m : 00s");
				clearInterval(interval);
				return;
			}
			const days = Math.floor(diff / (1000 * 60 * 60 * 24));
			const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
			const minutes = Math.floor((diff / (1000 * 60)) % 60);
			const seconds = Math.floor((diff / 1000) % 60);
			setTimeLeft(
				`${days.toString().padStart(2, "0")}d : ${hours
					.toString()
					.padStart(2, "0")}h : ${minutes
					.toString()
					.padStart(2, "0")}m : ${seconds.toString().padStart(2, "0")}s`
			);
		}, 1000);
		return () => clearInterval(interval);
	}, [monthEndISO]);

	return (
		<div className='relative flex flex-col min-h-screen text-white'>
			<GraphicalBackground />
			<Navbar />

			<main className='relative z-10 flex-grow'>
				{/* HERO SECTION */}
				<section className='flex flex-col-reverse items-center justify-between max-w-6xl gap-12 px-6 py-20 mx-auto lg:flex-row'>
					{/* Left: Stream Info */}
					<div className='flex-1 max-w-xl p-10 bg-[#000101]/70 backdrop-blur-md border border-[#087ee9]/30 rounded-3xl shadow-2xl'>
						<h1 className='text-5xl font-extrabold text-[#fefde0] leading-tight drop-shadow-lg'>
							MMontilt&apos;s <br /> Official Stream
						</h1>
						<div className='w-24 h-1 mt-6 rounded-full bg-[#087ee9]' />
						<p className='mt-6 text-lg text-[#fefde0]/80'>
							Watch thrilling gambling streams, big wins, and giveaways with
							MMontilt on Kick.
						</p>
						<Button
							size='lg'
							className='mt-6 text-lg font-semibold transition-transform hover:scale-105 hover:shadow-lg'
							style={{
								background: "linear-gradient(90deg, #087ee9, #ff2b10)",
								color: COLORS.light,
							}}
							asChild
						>
							<a
								href='https://rainbet.com/?r=MMontilt'
								target='_blank'
								rel='noreferrer'
								className='px-10 py-4 rounded-xl'
							>
								Register Now
							</a>
						</Button>
					</div>

					{/* Right: Stream Video */}
					<div className='flex-1 w-full max-w-xl overflow-hidden border-4 border-[#087ee9] rounded-3xl shadow-2xl aspect-video'>
						<iframe
							src='https://player.kick.com/MMontilt'
							frameBorder='0'
							allowFullScreen
							title='MMontilt Live Stream'
							className='w-full h-full'
						/>
					</div>
				</section>

				{/* COUNTDOWN SECTION REDESIGN */}
				<section className='relative flex flex-col items-center justify-between max-w-6xl gap-8 px-6 py-12 mx-auto lg:flex-row'>
					{/* Left Side: Info Card */}
					<div className='lg:w-1/2 p-8 bg-[#000101]/70 backdrop-blur-lg border border-[#087ee9]/40 rounded-3xl shadow-xl flex flex-col justify-center items-start'>
						<h2 className='text-4xl md:text-5xl font-extrabold text-[#087ee9] mb-4 drop-shadow-md'>
							Rainbet Exclusive Offer
						</h2>
						<p className='text-lg md:text-xl text-[#fefde0]/80 mb-6'>
							Join the future of decentralized betting and claim{" "}
							<span className='font-bold text-[#ff2b10]'>
								exclusive rewards
							</span>
							! <br />
							Use referral:{" "}
							<span className='font-bold text-[##087ee9]'>MMONTILT1</span>
						</p>
						<Button
							size='lg'
							className='text-lg font-semibold transition-transform hover:scale-105 hover:shadow-lg'
							style={{
								background: "linear-gradient(90deg, #f9b91f, #087ee9)",
								color: COLORS.dark,
							}}
							asChild
						>
							<a
								href='https://rainbet.com/?r=MMontilt'
								target='_blank'
								rel='noreferrer'
								className='px-10 py-4 rounded-xl'
							>
								Join Now
							</a>
						</Button>
					</div>

					{/* Right Side: Countdown & Promo Card */}
					<div className='flex flex-col gap-4 lg:w-1/2'>
						{/* Countdown Rectangle */}

						{/* Promo Banner */}
						<div className='w-full h-24 bg-[#111]/80 border border-[#087ee9]/50 rounded-2xl flex items-center justify-between px-4'>
							<Button
								size='sm'
								style={{ backgroundColor: "#f9b91f", color: COLORS.dark }}
								className='px-3 py-2 font-semibold rounded-lg'
							>
								Use Code: MMONTILT1
							</Button>
							<img
								src='https://www.btcgosu.com/wp-content/uploads/2025/07/241-RAINBET.png' // replace with your image
								alt='Promo Character'
								className='object-cover h-16 w-22 rounded-xl'
							/>
						</div>
					</div>
				</section>
				{/* COUNTDOWN SECTION REDESIGN */}
				<section className='relative flex flex-col items-center justify-between max-w-6xl gap-8 px-6 py-12 mx-auto lg:flex-row'>
					{/* Left Side: Info Card */}
					<div className='lg:w-1/2 p-8 bg-[#000101]/70 backdrop-blur-lg border border-[#087ee9]/40 rounded-3xl shadow-xl flex flex-col justify-center items-start'>
						<h2 className='text-4xl md:text-5xl font-extrabold text-[#087ee9] mb-4 drop-shadow-md'>
							Yeet Leaderboard
						</h2>
						<p className='text-lg md:text-xl text-[#fefde0]/80 mb-6'>
							Join the future of decentralized betting and claim{" "}
							<span className='font-bold text-[#ff2b10]'>
								exclusive rewards
							</span>
							! <br />
							Use referral:{" "}
							<span className='font-bold text-[#087ee9]'>TILT1</span>
						</p>
						<Button
							size='lg'
							className='text-lg font-semibold transition-transform hover:scale-105 hover:shadow-lg'
							style={{
								background: "linear-gradient(90deg, #f9b91f, #ff2b10)",
								color: COLORS.dark,
							}}
							asChild
						>
							<a
								href='https://yeet.com/?r=TILT1'
								target='_blank'
								rel='noreferrer'
								className='px-10 py-4 rounded-xl'
							>
								Join Now
							</a>
						</Button>
					</div>

					{/* Right Side: Countdown & Promo Card */}
					<div className='flex flex-col gap-4 lg:w-1/2'>
						{/* Countdown Rectangle */}
						<div className='relative w-full h-48 bg-[#000101]/70 border border-[#087ee9]/50 rounded-2xl shadow-xl flex items-center justify-center'>
							{["Days", "Hours", "Minutes", "Seconds"].map((label, idx) => {
								const timeParts = timeLeft.split(" : ");
								const value =
									timeParts.length === 4 ? timeParts[idx].slice(0, -1) : "--";

								return (
									<div key={label} className='flex flex-col items-center mx-2'>
										<div className='relative w-16 h-16 rounded-full bg-[#000101]/60 border-4 border-[#087ee9] shadow-lg flex items-center justify-center animate-pulse'>
											<span className='text-2xl md:text-3xl font-extrabold text-[#fefde0]'>
												{value}
											</span>
										</div>
										<span className='mt-1 text-sm font-semibold text-[#fefde0]/70'>
											{label}
										</span>
									</div>
								);
							})}
						</div>

						{/* Promo Banner for Yeet */}
					</div>
				</section>

				{/* FEATURES */}
				<section className='max-w-6xl px-6 py-20 mx-auto text-center'>
					<h2 className='mb-12 text-4xl font-bold text-[#fefde0]'>
						Why Join MMontilt?
					</h2>
					<div className='grid grid-cols-1 gap-10 sm:grid-cols-3'>
						{[
							{
								icon: <Dices className='w-12 h-12 text-[#ff2b10]' />,
								title: "Gambling Streams",
								description:
									"Watch high-stakes slot plays, thrilling wins, and real-time reactions.",
							},
							{
								icon: <Users className='w-12 h-12 text-[#087ee9]' />,
								title: "Community Engagement",
								description:
									"Suggest games, join the chat, and be part of the action every night.",
							},
							{
								icon: <Gift className='w-12 h-12 text-[#f9b91f]' />,
								title: "Giveaways & Rewards",
								description:
									"Win prizes, bonuses, and more through weekly leaderboard events.",
							},
						].map(({ icon, title, description }) => (
							<div
								key={title}
								className='flex flex-col items-center p-8 bg-[#000101]/70 border border-[#087ee9]/30 rounded-3xl shadow-lg hover:scale-105 transition-transform'
							>
								<div className='mb-4'>{icon}</div>
								<h3 className='mb-3 text-xl font-semibold text-[#f9b91f]'>
									{title}
								</h3>
								<p className='text-[#fefde0]/80'>{description}</p>
							</div>
						))}
					</div>
				</section>

				{/* SCHEDULE */}
				<section className='max-w-5xl px-6 py-16 mx-auto text-center'>
					<h2 className='mb-8 text-4xl font-bold text-[#087ee9]'>
						📅 Stream Schedule
					</h2>
					<p className='max-w-xl mx-auto mb-10 text-[#fefde0]/80'>
						MMontilt goes live <strong>every day</strong> — join the fun
						anytime!
					</p>
					<div className='flex flex-col gap-3 sm:hidden'>
						{["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day) => (
							<div
								key={day}
								className='flex items-center justify-between p-4 bg-[#000101]/70 border border-[#087ee9]/30 rounded-xl'
							>
								<span className='font-semibold text-[#f9b91f]'>{day}</span>
								<span className='text-[#fefde0]/80'>7:30 PM EST</span>
							</div>
						))}
					</div>
					<Button
						size='lg'
						style={{ backgroundColor: COLORS.blue, color: COLORS.light }}
						className='mt-8 transition-transform hover:scale-105'
						asChild
					>
						<a
							href='https://kick.com/MMontilt'
							target='_blank'
							rel='noreferrer'
						>
							Watch Live on Kick
						</a>
					</Button>
				</section>
			</main>

			<Footer />
		</div>
	);
};

export default HomePage;
