import { Collapse, List } from "antd";

export type Gear = [name: string, tag: string];

function GearList({ items }: { items: Gear[] }) {
  return (
    <List
      size="small"
      dataSource={items}
      renderItem={([name, tag]) => (
        <List.Item className="gear-item">
          <span>{name}</span>
          <span className="gear-tag">{tag}</span>
        </List.Item>
      )}
    />
  );
}

export function GearGroup({ label, items }: { label: string; items: Gear[] }) {
  return (
    <Collapse
      items={[{ key: label, label, children: <GearList items={items} /> }]}
    />
  );
}
