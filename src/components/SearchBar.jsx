function SearchBar({onPageChange}) {
    const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

    return (
        <nav>
            <div>
                <input type="text" placeholder="Buscar cóctel..." />
                <button>Buscar</button>
            </div>
            <div>
                <ul>
                    {
                        alphabet.map((letter) => (
                            <li key={letter} onClick={onPageChange(letter)}>{letter}</li>
                        ))
                    }
                </ul>
            </div>
        </nav>

    );
}

export default SearchBar;