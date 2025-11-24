import Rating from "@mui/material/Rating";

const Filter = ({ searchTerm, setSearchTerm, setRate, rate }) => {
  const handleReset = () => {
    setSearchTerm("");
    setRate(0);
  };

  return (
    <div>
      <input
        onChange={(e) => setSearchTerm(e.target.value)}
        type="text"
        value={searchTerm}
        placeholder="Search by title..."
      />

      <Rating
        onChange={(e) => setRate(e.target.value)}
        name="no-value"
        value={rate}
      />
      <button onClick={handleReset}>Reset</button>
    </div>
  );
};
export default Filter;
