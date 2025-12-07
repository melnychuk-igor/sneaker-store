import Card from "@/components/Card";

import searchImg from "@/assets/search.svg";
import btnRemoveImg from "@/assets/btn-remove.svg";

function Home({
  items,
  cartItems,
  searchValue,
  setSearchValue,
  onChangeSearchInput,
  onAddToFavorite,
  onAddToCart,
  isLoading,
}) {
  const renderItems = () => {
    const filtredItems = items.filter((item) =>
      item.title.toLowerCase().includes(searchValue.toLowerCase()),
    );

    return (isLoading ? [...Array(8)] : filtredItems).map((item, index) => (
      <Card
        key={isLoading ? `skeleton-${index}` : item.customId}
        onFavorite={(obj) => onAddToFavorite(obj)}
        onPlus={(obj) => onAddToCart(obj)}
        added={cartItems.some(
          (obj) => String(obj.customId) === String(item?.customId)
        )}
        loading={isLoading}
        {...item}
      />
    ));
  };

  return (
    <div className="content p-10">
      <div className="flex items-center justify-between mb-10">
        <h1>
          {searchValue ? `Search by query: ${searchValue}` : "All sneakers"}
        </h1>
        <div className="search-block flex">
          <img className="clear" src={searchImg} alt="Search" />
          {
          // searchValue && (
            <img
              onClick={() => setSearchValue('')}
              className={`${searchValue ? "" : "hidden-el"} transition-opacity duration-300`}
              src={btnRemoveImg}
              alt="Clear"
            />
          // )

                // className={`${styles.overlay} ${opened ? styles.overlayVisible : ""}`}
          
          }
          <input onChange={onChangeSearchInput} value={searchValue} placeholder="Search..." />
        </div>
      </div>
      <div className="grid grid-cols-4 justify-center gap-4">{renderItems()}</div>
    </div>
  );
}

export default Home;
