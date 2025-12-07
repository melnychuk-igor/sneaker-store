import { useContext } from "react";

import Card from "@/components/Card";

import {AppContext} from "../App";

function Favorites() {
  const {items, onAddToFavorite } = useContext(AppContext)
  
  return (
    <div className="content p-10">
      <div className="flex items-center justify-between mb-10">
        <h1>My favorites</h1>
      </div>

      <div className="grid grid-cols-4 justify-center gap-4">
        {items.map(
          (item, index) =>
            item.favorite && (
              <Card
                key={index}
                favorited={true}
                onFavorite={onAddToFavorite}
                {...item}
              />
            )
        )}
      </div>
    </div>
  );
}

export default Favorites;
