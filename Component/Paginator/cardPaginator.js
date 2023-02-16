import React, { useState } from "react";
import Card from "../Card/Card";
import styles from "./cardPaginator.module.css";

export default function CardPaginator({ items, itemsPerPage, deleteItem, addFeedback,
  addFlag,
  markCalled }) {
  const [currentPage, setCurrentPage] = useState(1);

  const currentItems = Array.isArray(items)
    ? items.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage)
    : items;

  const totalPages = Math.ceil(items.length / itemsPerPage);
  const handleClick = (pageNumber) => setCurrentPage(pageNumber);

  return (
    <div>
      {currentItems.map((item) => (
        <Card key={item._id}
          ele={item}
          deleteItem={deleteItem}
          addFeedback={addFeedback}
          addFlag={addFlag}
          markCalled={markCalled} />
      ))}

      {totalPages > 1 && (
        <div className={styles.paginator}>
          {currentPage > 1 && (
            <button className={styles.paginatorbutton} onClick={() => setCurrentPage(currentPage - 1)}>
              &lt;
            </button>
          )}

          {Array.from(Array(totalPages).keys()).map((pageNumber) => (
            <button
              className={`${styles.paginatorbutton} ${currentPage === pageNumber + 1 ? styles.currentpage : ""}`}
              key={pageNumber}
              onClick={() => handleClick(pageNumber + 1)}
            >
              {pageNumber + 1}
            </button>
          ))}

          {currentPage < totalPages && (
            <button className={styles.paginatorbutton} onClick={() => setCurrentPage(currentPage + 1)}>
              &gt;
            </button>
          )}
        </div>
      )}
    </div>
  );
}
