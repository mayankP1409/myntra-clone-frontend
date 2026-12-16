const SearchSuggestions = ({ suggestions , onSelect }) => {

    return (
    <div className="search_suggestions">
        {suggestions.map((item) => (
            <div className="suggestion_item" key={item.id} onClick={() => onSelect(item)}>
                <img src={item.image} alt={item.item_name} />

                <div className="suggestion_details">
                    <span className="suggestion_name">
                        {item.item_name}
                    </span>
                    <span className="suggestion_company">
                        {item.company}
                    </span>
                </div>
            </div>
        ))}
    </div>
    );
};

export default SearchSuggestions;
