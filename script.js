const gridAnchor = document.querySelector('#js-anchor');
const gridBtn = document.querySelector('#create-grid-btn');
const rowIn = document.querySelector('#row-num-input');
const colIn = document.querySelector('#col-num-input');

let num_of_rows;
let num_of_cols;

let cur_col_val;
let cur_row_val;

gridBtn.addEventListener('click', () => {
  if (checkInputChange()) {
    num_of_rows = Number(rowIn.value);
    num_of_cols = Number(colIn.value);
    createOriginalGrid();
    cur_col_val = num_of_rows;
    cur_row_val = num_of_cols;
  } else {
    window.alert(`Please enter a non-zero or a different set of inputs for your grid`);
  }
});

function checkInputChange() {
  // Hasn't ran before
  if ((cur_col_val === undefined && cur_row_val === undefined) && (Number(colIn.value) > 0) && (Number(colIn.value) > 0)) {
    return true;
  } else if (!(cur_col_val === undefined || cur_row_val === undefined) && (Number(colIn.value) > 0) && (Number(colIn.value) > 0) && !(cur_col_val === Number(colIn.value) && Number(rowIn.value) === cur_row_val)) { // Has ran and inputs are different
    return true;
  }
  return false;
}

// TODO: Validate input
// function validateInput() {}

// TODO: Remove grid when there is a change in the inputs

function createOriginalGrid() {
  const outerContainer = document.createElement('div');

  outerContainer.style.display = 'flex';
  outerContainer.style.flexDirection = 'column'
  //outerContainer.style.justifyContent = 'center';
  outerContainer.style.height = '80vh';
  outerContainer.style.width = '80%';
  // outerContainer.style.justifyContent = 'center';
  // outerContainer.style.alignItems = 'center';

  gridAnchor.append(outerContainer);

  for (let i = 0; i < num_of_cols; i++) {
    // Create single flex div to have four children attached
    const rowDiv = document.createElement('div');
    addParentStyling(rowDiv);

    for (let j = 0; j < num_of_rows; j++) {
      // Create four children divs that follow the proper class properties
      //   to allow the trace effect
      const childDiv = document.createElement('div');
      childDiv.style.backgroundColor = 'red';
      childDiv.textContent = `${i} x ${j}`;
      addChildStyling(childDiv);
      rowDiv.appendChild(childDiv);
    }
    outerContainer.appendChild(rowDiv);
  }
}

function assignFlexGrowOne(flexChildEle) {
  flexChildEle.style.flexBasis = '1';
}

function addParentStyling(parDiv) {
  parDiv.style.backgroundColor = 'blue';
  parDiv.style.display = 'flex';
  parDiv.style.flex = 1;
}

function addChildStyling(chldDiv) {
  chldDiv.style.flex = '1';
  chldDiv.style.border = '2px dashed red';
  chldDiv.style.boxSizing = 'border-box';
  chldDiv.style.backgroundColor = 'chartreuse'

}