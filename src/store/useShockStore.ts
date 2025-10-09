import { create } from "zustand";
import axios from "axios";

interface ShockReferral {
	username: string;
	volume: number;
	tier: string;
	tierImage: string;
}

interface ShockState {
	referrals: ShockReferral[];
	loading: boolean;
	error: string | null;
	fetchReferrals: (startDate?: string, endDate?: string) => Promise<void>;
}

export const useShockStore = create<ShockState>((set) => ({
	referrals: [],
	loading: false,
	error: null,

	fetchReferrals: async (startDate, endDate) => {
		set({ loading: true, error: null });
		try {
			const query =
				startDate && endDate
					? `?startDate=${startDate}&endDate=${endDate}`
					: "";
			const res = await axios.get(
				`https://mmontiltdata-production.up.railway.app/api/referrals${query}`
			);
			set({ referrals: res.data, loading: false });
		} catch (err: any) {
			set({ error: err.message, loading: false });
		}
	},
}));
