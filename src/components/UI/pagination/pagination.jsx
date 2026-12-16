import React from 'react';
import { getPageArray } from '../../../utlis/utils'; 

const Pagination = ({totalPages, page, changePage}) => { 
      const arrayPage = getPageArray(totalPages)  
    return (   
           <div className="page__wrapper">
             {arrayPage.map(p =>  
              <span    
              onClick={() => changePage(p)}
              key={p}  
              className={p === page ? 'page page__current' : 'page'}
              >
                {p}  
              </span>
             )}
            </div> 
    ); 
};

export default Pagination;          