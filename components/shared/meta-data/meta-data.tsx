import MetaItem, {
  type MetaItemProps,
} from "@/components/shared/meta-data/meta-item";

interface MetaDataProps {
  items: MetaItemProps[];
}

export default function MetaData({ items }: MetaDataProps) {
  return (
    <div className="flex flex-col font-medium xl:flex-row xl:divide-x">
      {items.map((item, index) => (
        <MetaItem {...item} key={index} />
      ))}
    </div>
  );
}
