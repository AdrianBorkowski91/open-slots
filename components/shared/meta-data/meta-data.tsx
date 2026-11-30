import MetaItem, {
  MetaItemProps,
} from "@/components/shared/meta-data/meta-item";

interface MetaDataProps {
  items: MetaItemProps[];
}

export default function MetaData({ items }: MetaDataProps) {
  return (
    <div className={"flex mt-4 divide-x font-medium"}>
      {items.map((item, index) => (
        <MetaItem {...item} key={index} />
      ))}
    </div>
  );
}
