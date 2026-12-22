import { useState } from 'react';

export default function SortGroupsActivity({ groups, items }) {
  const [placed, setPlaced] = useState({});

  const onDrop = (groupId, itemId) => {
    setPlaced((p) => ({ ...p, [itemId]: groupId }));
  };

  const remaining = items.filter((it) => !placed[it.id]);

  return (
    <section className="activity sort">
      <h2>Sort the sentences into the right group</h2>
      <div className="sort__pool">
        {remaining.map((it) => (
          <div key={it.id} className="sort__chip" draggable
            onDragStart={(e) => e.dataTransfer.setData('text/plain', it.id)}>
            {it.text}
          </div>
        ))}
      </div>
      <div className="sort__groups">
        {groups.map((g) => (
          <div key={g.id} className="sort__group"
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => onDrop(g.id, e.dataTransfer.getData('text/plain'))}>
            <h3>{g.label}</h3>
            {items.filter((it) => placed[it.id] === g.id).map((it) => (
              <div key={it.id} className={`sort__chip ${it.group === g.id ? 'ok' : 'ko'}`}>
                {it.text}
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}