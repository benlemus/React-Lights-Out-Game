import { render, fireEvent } from "@testing-library/react";
import Cell from "./Cell";

it("should render", () => {
  render(
    <table>
      <tbody>
        <tr>
          <Cell isLit={true} />
        </tr>
      </tbody>
    </table>
  );
});
