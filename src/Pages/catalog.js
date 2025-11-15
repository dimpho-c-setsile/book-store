export function Catalog() { 
  const location = useLocation() 
  const queryParams = new URLSearchParams(location.search) 
  const categoryParam = queryParams.get('category') 
  const [selectedCategory, setSelectedCategory] = useState<string | null>( 
    categoryParam
  ) 
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 50]) 
  const [sortBy, setSortBy] = useState<string>('featured') 
  const [showFilters, setShowFilters] = useState(false) 
  // Extract all unique categories from books 
  const categories = Array.from(new Set(books.map((book) => book.category))) 
  // Filter and sort books 
  const filteredBooks = books 
    .filter((book) => { 
      const matchesCategory = 
        !selectedCategory || book.category === selectedCategory 
      const matchesPrice = 
        book.price >= priceRange[0] && book.price <= priceRange[1] 
      return matchesCategory && matchesPrice 
    }) 
    .sort((a, b) => { 
      switch (sortBy) { 
        case 'priceAsc': 
          return a.price - b.price 
        case 'priceDesc': 
          return b.price - a.price 
        case 'titleAsc': 
          return a.title.localeCompare(b.title) 
        case 'titleDesc': 
          return b.title.localeCompare(a.title) 
        case 'featured': 
        default: 
          return (b.featured ? 1 : 0) - (a.featured ? 1 : 0) 
      } 
    }) 
  // Update URL when filters change 
  useEffect(() => { 
    const params = new URLSearchParams() 
    if (selectedCategory) { 
      params.set('category', selectedCategory) 
    } 
    const newUrl = `${window.location.pathname}${params.toString() ? 
`?${params.toString()}` : ''}` 
    window.history.replaceState({}, '', newUrl) 
  }, [selectedCategory]) 
  return ( 
    <div className="bg-white"> 
      <div className="container mx-auto px-4 py-8"> 
        <div className="flex flex-col md:flex-row justify-between items-start mb-6"> 
          <h1 className="text-3xl font-bold mb-4 md:mb-0"> 
            {selectedCategory ? selectedCategory : 'All Books'} 
          </h1> 
          <div className="flex items-center space-x-4 w-full md:w-auto"> 
            <div className="relative w-full md:w-auto"> 
              <select 
                value={sortBy} 
                onChange={(e) => setSortBy(e.target.value)} 
                className="appearance-none block w-full bg-white border border-gray-300 
rounded-md py-2 pl-3 pr-10 text-base focus:outline-none focus:ring-2 focus:ring-blue-500 
focus:border-blue-500" 
              > 
                <option value="featured">Featured</option> 
                <option value="priceAsc">Price: Low to High</option> 
                <option value="priceDesc">Price: High to Low</option> 
                <option value="titleAsc">Title: A-Z</option> 
                <option value="titleDesc">Title: Z-A</option> 
              </select> 
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center 
px-2 text-gray-700"> 
                <SlidersIcon className="h-4 w-4" /> 
              </div> 
            </div> 
            <button 
              onClick={() => setShowFilters(!showFilters)} 
              className="md:hidden inline-flex items-center px-3 py-2 border border-gray-300 
rounded-md bg-white text-gray-700" 
            > 
              <FilterIcon className="h-4 w-4 mr-2" /> Filters 
            </button> 
          </div> 
        </div>
           <div className="grid grid-cols-1 md:grid-cols-4 gap-8"> 
          {/* Filters - Desktop */} 
          <div className="hidden md:block"> 
            <div className="bg-white rounded-lg shadow-md p-6"> 
              <h3 className="font-semibold text-lg mb-4">Filters</h3> 
              <div className="mb-6"> 
                <h4 className="font-medium mb-2">Categories</h4> 
                <div className="space-y-2"> 
                  <div className="flex items-center"> 
                    <input 
                      id="all-categories" 
                      type="radio" 
                      name="category" 
                      checked={!selectedCategory} 
                      onChange={() => setSelectedCategory(null)} 
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500" 
                    /> 
                    <label 
                      htmlFor="all-categories" 
                      className="ml-2 text-gray-700" 
                    > 
                      All Categories 
                    </label> 
                  </div> 
                  {categories.map((category) => ( 
                    <div key={category} className="flex items-center"> 
                      <input 
                        id={`category-${category}`} 
                        type="radio" 
                        name="category" 
                        checked={selectedCategory === category} 
                        onChange={() => setSelectedCategory(category)} 
                        className="h-4 w-4 text-blue-600 focus:ring-blue-500" 
                      /> 
                      <label 
                        htmlFor={`category-${category}`} 
                        className="ml-2 text-gray-700" 
                      > 
                        {category} 
                      </label> 
                    </div> 
                  ))} 
                </div> 
              </div> 
              <div> 
                <h4 className="font-medium mb-2">Price Range</h4> 
                <div className="flex items-center space-x-2"> 
                  <input 
                    type="range" 
                    min="0" 
                    max="50" 
                    step="5" 
                    value={priceRange[1]} 
                    onChange={(e) => 
                      setPriceRange([priceRange[0], parseInt(e.target.value)]) 
                    } 
                    className="w-full" 
                  /> 
                </div> 
                <div className="flex justify-between mt-2"> 
                  <span className="text-sm text-gray-600"> 
                    ${priceRange[0]} 
                  </span> 
                  <span className="text-sm text-gray-600"> 
                    ${priceRange[1]} 
                  </span> 
                </div> 
              </div> 
            </div> 
          </div> 
          {/* Filters - Mobile */} 
          {showFilters && ( 
            <div className="md:hidden bg-white rounded-lg shadow-md p-6 mb-6"> 
              <div className="mb-6"> 
                <h4 className="font-medium mb-2">Categories</h4> 
                <div className="space-y-2"> 
                  <div className="flex items-center"> 
                    <input 
                      id="mobile-all-categories" 
                      type="radio" 
                      name="mobile-category" 
                      checked={!selectedCategory} 
                      onChange={() => setSelectedCategory(null)} 
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500" 
                    /> 
                    <label 
                      htmlFor="mobile-all-categories" 
                      className="ml-2 text-gray-700" 
                    > 
                      All Categories 
                    </label> 
                  </div> 
                  {categories.map((category) => ( 
                    <div 
                      key={`mobile-${category}`} 
                      className="flex items-center" 
                    > 
                      <input 
                        id={`mobile-category-${category}`} 
                        type="radio" 
                        name="mobile-category" 
                        checked={selectedCategory === category} 
                        onChange={() => setSelectedCategory(category)} 
                        className="h-4 w-4 text-blue-600 focus:ring-blue-500" 
                      /> 
                      <label 
                        htmlFor={`mobile-category-${category}`} 
                        className="ml-2 text-gray-700" 
                      > 
                        {category} 
                      </label> 
                    </div> 
                  ))} 
                </div> 
              </div> 
              <div> 
                <h4 className="font-medium mb-2">Price Range</h4> 
                <div className="flex items-center space-x-2"> 
                  <input 
                    type="range" 
                    min="0" 
                    max="50" 
                    step="5" 
                    value={priceRange[1]} 
                    onChange={(e) => 
                      setPriceRange([priceRange[0], parseInt(e.target.value)]) 
                    } 
                    className="w-full" 
                  /> 
                </div> 
                <div className="flex justify-between mt-2"> 
                  <span className="text-sm text-gray-600"> 
                    ${priceRange[0]} 
                  </span> 
                  <span className="text-sm text-gray-600"> 
                    ${priceRange[1]} 
                  </span> 
                </div> 
              </div> 
            </div> 
          )} 
          {/* Book Grid */} 
          <div className="md:col-span-3"> 
            {filteredBooks.length > 0 ? ( 
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"> 
                {filteredBooks.map((book) => ( 
                  <div key={book.id}> 
                    <BookCard book={book} /> 
                  </div> 
                ))} 
              </div> 
            ) : ( 
              <div className="text-center py-12"> 
                <h3 className="text-lg font-medium mb-2">No books found</h3> 
                <p className="text-gray-600"> 
                  Try adjusting your filters to find what you're looking for. 
                </p> 
              </div> 
            )} 
          </div> 
        </div> 
      </div> 
    </div> 
  ) 
}