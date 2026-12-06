interface StatsRowProps {
  totalCountries: string;
  globalPopulation: string;
  totalArea: string;
  topRegion: string;
  topCurrency: string;
}

import { CircleDollarSign, Globe, MapPin, UserRoundGroup, UsersRound } from "lucide-react";
import StatCard from "../ui/StatCard";

export default function StatsRow({
  totalCountries,
  globalPopulation,
  totalArea,
  topRegion,
  topCurrency,
}: StatsRowProps) {
  return (
    <section aria-label="Global statistics" className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-5">
      <StatCard
        icon={UserRoundGroup}
        heading="Total Nations"
        stat={totalCountries}
        tone="rose"
      />
      <StatCard
        icon={UsersRound}
        heading="Global Population"
        stat={globalPopulation}
        tone="blue"
      />
      <StatCard icon={Globe} heading="Total Area" stat={totalArea} tone="emerald" />
      <StatCard
        icon={MapPin}
        heading="Top Region"
        stat={topRegion}
        tone="violet"
      />
      <StatCard
        icon={CircleDollarSign}
        heading="Top Currency"
        stat={topCurrency}
        tone="amber"
      />
    </section>
  );
}
