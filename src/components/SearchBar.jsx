import { useState, useEffect } from 'react';
import { FiSearch } from 'react-icons/fi';

const searchExamples = [
  "e.g., 'iPhone'",
  "e.g., 'laptop'",
  "e.g., 'skincare'",
  "e.g., 'watch'",
  "e.g., 'shoes'",
];

const SearchBar = ({ onSearch }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [placeholder, setPlaceholder] = useState(searchExamples[0]);
  const [exampleIndex, setExampleIndex] = useState(0);
 
  useEffect(() => {
    const interval = setInterval(() => {
      setExampleIndex((prevIndex) => (prevIndex + 1) % searchExamples.length);
    }, 3000);  

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    setPlaceholder(searchExamples[exampleIndex]);
  }, [exampleIndex]);

  const handleChange = (e) => {
    setSearchTerm(e.target.value);
    onSearch(e.target.value);
  };

  return (
    <div className="relative w-full max-w-md mx-auto">
      <input
        type="text"
        value={searchTerm}
        onChange={handleChange}
        placeholder={placeholder}
        className="w-full px-4 py-2 pr-10 border rounded-full shadow-sm border-gray-300 dark:border-gray-600 bg-light-card-bg dark:bg-dark-card-bg focus:outline-none focus:ring-2 focus:ring-brand-olive dark:focus:ring-brand-mustard"
      />
      <FiSearch className="absolute w-5 h-5 -translate-y-1/2 top-1/2 right-4 text-gray-400" />
    </div>
  );
};

export default SearchBar;