export const VERIFIED_ON = "2026-12-03";
export const PASS_PRICES = [
  { hours: 24, adult: 1000, child: 500 },
  { hours: 48, adult: 1500, child: 750 },
  { hours: 72, adult: 2000, child: 1000 },
] as const;

export type Passenger = "adult" | "child";
export type Ride = { minute: number; fare: number };

export function compareFares(rides: Ride[], passenger: Passenger) {
  const singleTotal = rides.reduce((sum, ride) => sum + ride.fare, 0);
  const firstRide = Math.min(...rides.map(ride => ride.minute));
  const passes = PASS_PRICES.map(pass => {
    const expiration = firstRide + pass.hours * 60;
    const covered = rides.filter(ride => ride.minute < expiration);
    const coveredFare = covered.reduce((sum, ride) => sum + ride.fare, 0);
    const outsideFare = singleTotal - coveredFare;
    const price = pass[passenger];
    return {
      hours: pass.hours, price, covered: covered.length, outsideFare,
      total: price + outsideFare, savings: coveredFare - price,
    };
  });
  return { singleTotal, passes };
}
