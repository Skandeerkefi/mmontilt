import { useState, useEffect } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { LeaderboardTable } from "@/components/LeaderboardTable";
import {
	useLeaderboardStore,
	LeaderboardPlayer,
	LeaderboardPeriod,
} from "@/store/useLeaderboardStore";
import {
	Crown,
	Info,
	Loader2,
	Trophy,
	Award,
	Medal,
	Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
	Tooltip,
	TooltipContent,
	TooltipProvider,
	TooltipTrigger,
} from "@/components/ui/tooltip";
import { Alert, AlertDescription } from "@/components/ui/alert";
import GraphicalBackground from "@/components/GraphicalBackground";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAuthStore } from "@/store/useAuthStore";

const COLORS = {
	background: "#000101",
	primary: "#087ee9", // main blue
	accent: "#f9b91f", // gold
	alert: "#ff2b10", // red
	light: "#fefde0", // light text
};

function LeaderboardPage() {
	const { leaderboard, period, setPeriod, fetchLeaderboard, isLoading, error } =
		useLeaderboardStore();
	const { user } = useAuthStore();

	const [timeLeft, setTimeLeft] = useState<string>("");
	const [pickedWinner, setPickedWinner] = useState<LeaderboardPlayer | null>(
		null
	);
	const [dateRange, setDateRange] = useState<{ start: string; end: string }>({
		start: "",
		end: "",
	});

	useEffect(() => {
		fetchLeaderboard();
	}, [period, fetchLeaderboard]);

	useEffect(() => {
		const now = new Date();

		if (period === "monthly") {
			const start = new Date(now.getFullYear(), now.getMonth(), 1);
			const end = new Date(now.getFullYear(), now.getMonth() + 1, 0);
			setDateRange({
				start: start.toISOString().split("T")[0],
				end: end.toISOString().split("T")[0],
			});
		} else {
			const baseStart = new Date("2025-08-17T00:00:00Z");
			const baseEnd = new Date("2025-08-24T23:59:59Z");
			while (now > baseEnd) {
				baseStart.setDate(baseStart.getDate() + 7);
				baseEnd.setDate(baseEnd.getDate() + 7);
			}
			setDateRange({
				start: baseStart.toISOString().split("T")[0],
				end: baseEnd.toISOString().split("T")[0],
			});
		}
	}, [period]);

	useEffect(() => {
		if (!dateRange.end) return;
		const interval = setInterval(() => {
			const end = new Date(dateRange.end + "T23:59:59");
			const diff = end.getTime() - Date.now();
			if (diff <= 0) return setTimeLeft("Leaderboard period has ended.");
			const d = Math.floor(diff / (1000 * 60 * 60 * 24));
			const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
			const m = Math.floor((diff / (1000 * 60)) % 60);
			const s = Math.floor((diff / 1000) % 60);
			setTimeLeft(`${d}d ${h}h ${m}m ${s}s remaining`);
		}, 1000);
		return () => clearInterval(interval);
	}, [dateRange]);

	const handlePickWinner = () => {
		if (leaderboard.length === 0) return;
		const randomIndex = Math.floor(Math.random() * leaderboard.length);
		setPickedWinner(leaderboard[randomIndex]);
	};

	return (
		<div
			className='relative flex flex-col min-h-screen'
			style={{  color: COLORS.light }}
		>
			<GraphicalBackground />
			<Navbar />

			<main className='container relative z-10 flex-grow max-w-6xl px-6 py-12 mx-auto'>
				{/* Header */}
				<div className='flex flex-col items-center justify-between gap-4 mb-10 sm:flex-row'>
					<div
						className='flex items-center gap-3'
						style={{ color: COLORS.primary }}
					>
						<Crown className='w-7 h-7' />
						<h1 className='text-3xl font-extrabold tracking-tight'>
							Rainbet Leaderboard
						</h1>
					</div>

					<TooltipProvider>
						<Tooltip>
							<TooltipTrigger asChild>
								<button
									className='flex items-center gap-1 text-sm font-semibold transition-colors'
									style={{ color: COLORS.accent }}
								>
									<Info className='w-5 h-5' /> How It Works
								</button>
							</TooltipTrigger>
							<TooltipContent
								className='max-w-xs p-3 text-sm border rounded-md shadow-lg'
								style={{
									backgroundColor: COLORS.background,
									borderColor: COLORS.primary,
									color: COLORS.light,
								}}
							>
								The leaderboard ranks players based on their total wager amount
								using the{" "}
								<span style={{ color: COLORS.accent }}>LIKETHACHEESE</span>{" "}
								affiliate code on Rainbet.
							</TooltipContent>
						</Tooltip>
					</TooltipProvider>
				</div>

				{/* Tabs */}
				<Tabs
					value={period}
					onValueChange={(val) => setPeriod(val as LeaderboardPeriod)}
					className='mb-8'
				>
					<TabsList
						className='grid w-full grid-cols-2 p-1 shadow-md rounded-2xl'
						style={{ backgroundColor: "#001426" }}
					>
						<TabsTrigger
							value='monthly'
							className='text-white data-[state=active]:bg-[#087ee9] data-[state=active]:text-white rounded-xl transition-colors'
						>
							Monthly
						</TabsTrigger>
						<TabsTrigger
							value='weekly'
							className='text-white data-[state=active]:bg-[#f9b91f] data-[state=active]:text-black rounded-xl transition-colors'
						>
							Weekly
						</TabsTrigger>
					</TabsList>
				</Tabs>

				{/* Error */}
				{error && (
					<Alert
						variant='destructive'
						className='mb-8 shadow-md'
						style={{
							backgroundColor: `${COLORS.alert}30`,
							borderColor: COLORS.alert,
							color: COLORS.light,
						}}
					>
						<AlertDescription>
							Failed to load leaderboard: {error}
						</AlertDescription>
					</Alert>
				)}

				{/* Reward Cards */}
				<section className='mb-12'>
					<h2
						className='mb-8 text-3xl font-bold tracking-wide text-center'
						style={{ color: COLORS.accent }}
					>
						Top Players
					</h2>
					<div className='grid grid-cols-1 gap-8 md:grid-cols-3'>
						{leaderboard.length > 0 ? (
							<>
								<RewardCard
									position='2nd Place'
									reward={period === "monthly" ? "$120" : "$100"}
									player={leaderboard[1]}
									icon={<Award className='text-[#087ee9] w-9 h-9' />}
								/>
								<RewardCard
									position='1st Place'
									reward={period === "monthly" ? "$300" : "$150"}
									player={leaderboard[0]}
									icon={<Trophy className='w-10 h-10 text-[#f9b91f]' />}
								/>
								<RewardCard
									position='3rd Place'
									reward={period === "monthly" ? "$60" : "$50"}
									player={leaderboard[2]}
									icon={<Medal className='w-8 h-8 text-[#ff2b10]' />}
								/>
							</>
						) : (
							<p className='col-span-3 italic text-center text-gray-400'>
								No leaderboard data available
							</p>
						)}
					</div>
				</section>

				{/* Leaderboard Table */}
				<section>
					<div className='flex flex-col items-center justify-center mb-6'>
						<h2
							className='inline-block px-8 py-2 text-2xl font-semibold text-center border-2 rounded-md'
							style={{ borderColor: COLORS.primary, color: COLORS.primary }}
						>
							{period === "monthly" ? "Monthly" : "Weekly"} Leaderboard
						</h2>
						<p
							className='mt-2 text-sm select-none'
							style={{ color: COLORS.accent }}
						>
							Period: {dateRange.start} → {dateRange.end}
						</p>
						<p
							className='mt-1 text-sm select-none'
							style={{ color: COLORS.primary }}
						>
							{timeLeft}
						</p>
					</div>

					{isLoading ? (
						<div className='flex items-center justify-center h-52'>
							<Loader2
								className='w-10 h-10 animate-spin'
								style={{ color: COLORS.primary }}
							/>
						</div>
					) : (
						<LeaderboardTable period={period} data={leaderboard} />
					)}

					{/* Admin Winner Picker */}
					{user?.role === "admin" &&
						period === "weekly" &&
						leaderboard.length > 0 && (
							<div className='mt-8 text-center'>
								<Button
									onClick={handlePickWinner}
									className='flex items-center gap-2 font-semibold'
									style={{
										backgroundColor: COLORS.primary,
										color: COLORS.light,
									}}
								>
									<Sparkles className='w-5 h-5' /> Pick Random Winner
								</Button>

								{pickedWinner && (
									<div
										className='p-4 mt-4 border shadow-md rounded-xl'
										style={{
											backgroundColor: "#001426",
											borderColor: COLORS.accent,
										}}
									>
										<p
											className='text-lg font-bold'
											style={{ color: COLORS.accent }}
										>
											🎉 Winner: {pickedWinner.username}
										</p>
										<p className='text-sm' style={{ color: COLORS.light }}>
											Wager: ${pickedWinner.wager.toLocaleString()}
										</p>
									</div>
								)}
							</div>
						)}
				</section>
			</main>

			<Footer />
		</div>
	);
}

interface RewardCardProps {
	position: string;
	reward: string;
	player?: LeaderboardPlayer;
	icon?: React.ReactNode;
}

function RewardCard({ position, reward, player, icon }: RewardCardProps) {
	return (
		<div
			className='flex flex-col h-full overflow-hidden rounded-xl shadow-lg border transition-transform hover:scale-[1.02]'
			style={{
				borderColor: "#087ee9",
				backgroundColor: "#001426",
				color: "#fefde0",
			}}
		>
			<div className='flex flex-col items-center flex-grow p-6 text-center'>
				<div className='mb-5'>{icon}</div>
				<h3
					className='mb-3 text-xl font-bold tracking-wide'
					style={{ color: "#087ee9" }}
				>
					{position}
				</h3>

				{player ? (
					<>
						<p className='text-lg font-semibold' style={{ color: "#f9b91f" }}>
							{player.username}
						</p>
						<p className='text-lg font-medium' style={{ color: "#fefde0" }}>
							$ {player.wager.toLocaleString()}
						</p>
						<a
							href='https://discord.gg/s7hgvGGaV4'
							target='_blank'
							rel='noreferrer'
							className='w-full mt-6'
						>
							<Button
								className='w-full font-semibold'
								style={{
									backgroundColor: "#087ee9",
									color: "#fefde0",
								}}
							>
								Claim Prize
							</Button>
						</a>
					</>
				) : (
					<p className='text-lg font-medium'>{reward}</p>
				)}
			</div>
		</div>
	);
}

export default LeaderboardPage;
