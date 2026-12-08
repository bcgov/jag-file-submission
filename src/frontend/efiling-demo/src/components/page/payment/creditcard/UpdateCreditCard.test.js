import React from "react";
import { createMemoryHistory } from "history";
import { render, fireEvent } from "@testing-library/react";
import { useRouter } from "next/router";
import UpdateCreditCard from "./UpdateCreditCard";

// UpdateCreditCard reads the query string from next/router, which is not mounted under jest.
jest.mock("next/router", () => ({
  useRouter: jest.fn(),
}));

// Keys are in alphabetical order, which is the order the committed snapshot lists them in.
// This must be one stable object: the component re-runs its effect whenever router.query changes.
const query = {
  hashExpiry: "202012302048",
  hashValue: "97F9D18E87F902807890CBF8B11D3244",
  merchantId: "merchantid",
  operationType: "N",
  ref1: "customerCode",
  serviceVersion: "1",
  trnLanguage: "eng",
  trnOrderNumber: "C1234",
  trnReturnURL: "http://localhost:3000/efilinghub",
};

describe("Success", () => {
  const header = {
    name: "eFiling Demo Client",
    history: createMemoryHistory(),
  };

  const page = { header };

  beforeEach(() => {
    // package.json sets resetMocks: true, so this has to be set again for every test.
    useRouter.mockReturnValue({ query });
    window.open = jest.fn();
  });

  test("Component matches the snapshot", () => {
    const { asFragment } = render(<UpdateCreditCard page={page} />);

    expect(asFragment()).toMatchSnapshot();
  });

  test("Click on success should redirect to efilinghub with error code 1", () => {
    const { getByText } = render(<UpdateCreditCard page={page} />);

    fireEvent.click(getByText("Simulate Card Update Success"));

    expect(window.open).toBeCalledWith(
      "http://localhost:3000/efilinghub?responseCode=1",
      "_self"
    );
  });

  test("Click on failure should redirect to efilinghub with error code 19", () => {
    const { getByText } = render(<UpdateCreditCard page={page} />);

    fireEvent.click(getByText("Simulate Card Update Failure"));

    expect(window.open).toBeCalledWith(
      "http://localhost:3000/efilinghub?responseCode=19",
      "_self"
    );
  });
});
