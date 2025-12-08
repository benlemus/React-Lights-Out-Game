import { fireEvent, render } from "@testing-library/react";
import Board from "./Board";

const snapshotValues = [
  0.1, 0.95, 0.3, 0.2, 0.8, 0.55, 0.4, 0.75, 0.1, 0.4, 0.25, 0.95, 0.8, 0.7,
  0.6, 0.1,
];

const cellClickValues = [
  0.1, 0.9, 0.1, 0.9, 0.1, 0.9, 0.1, 0.9, 0.1, 0.9, 0.1, 0.9, 0.1, 0.9, 0.1,
  0.9, 0.1, 0.9, 0.1, 0.9, 0.1, 0.9, 0.1, 0.9, 0.1,
];

const winningValues = [
  0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.7, 0.1, 0.1, 0.7,
  0.7,
];

let mockIndex = 0;
const mockRandoms = (values) => {
  mockIndex = 0;
  jest.spyOn(Math, "random").mockImplementation(() => {
    return values[mockIndex++ % values.length];
  });
};

afterEach(() => {
  jest.restoreAllMocks();
});

it("should render same board everytime", () => {
  mockRandoms(snapshotValues);
  const { asFragment } = render(<Board nrows={4} ncols={4} />);
  expect(asFragment()).toMatchSnapshot();
});

it("toggles class for cells when clicked", () => {
  mockRandoms(cellClickValues);
  const { container } = render(<Board nrows={5} ncols={5} />);

  let cells = container.querySelectorAll("td");
  const centerCell = cells[12];

  expect(centerCell).toHaveClass("Cell-lit");

  fireEvent.click(centerCell);

  const listAfterClick = [
    true,
    false,
    true,
    false,
    true,
    false,
    true,
    true,
    true,
    false,
    true,
    false,
    false,
    false,
    true,
    false,
    true,
    false,
    true,
    false,
    true,
    false,
    true,
    false,
    true,
  ];

  cells = container.querySelectorAll("td");

  listAfterClick.forEach((lit, idx) => {
    const cell = cells[idx];

    if (lit) {
      expect(cell).toHaveClass("Cell");
      expect(cell).toHaveClass("Cell-lit");
    } else {
      expect(cell).toHaveClass("Cell ");
    }
  });
});

it("checks for a win and shows win message", () => {
  mockRandoms(winningValues);

  const { container, getByText } = render(<Board nrows={4} ncols={4} />);

  let cells = container.querySelectorAll("td");
  const lastCell = cells[15];

  expect(lastCell).toHaveClass("Cell ");

  fireEvent.click(lastCell);

  expect(getByText("You Won!")).toBeInTheDocument();
});
