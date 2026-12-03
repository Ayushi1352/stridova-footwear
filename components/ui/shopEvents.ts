/** A product's "Contact Us" sends the product to the enquiry form (one window event), which picks it in its "Style" list */
export const ORDER_EVENT = "stridova:order";

/** Picks the product in the enquiry form (the link itself scrolls down to the form) */
export const orderProduct = (product: string) => {
  window.dispatchEvent(new CustomEvent<string>(ORDER_EVENT, { detail: product }));
};
