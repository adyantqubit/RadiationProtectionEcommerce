import React, { useEffect, useState, useRef, useContext } from "react";
import { useNavigate, useParams, useLocation } from "react-router-dom";
import EditProductStyles from "./EditProduct.module.css";
import {
  addToCart,
  checkIfProductExistsInCart,
  updateCart,
  editProductDetail,
} from "../../Api/services";
import config from "../../Api/config";
import parse from "html-react-parser";
import { Swiper, SwiperSlide } from "swiper/react";
import "./swiper.css";
import "swiper/css/navigation";
import { Navigation } from "swiper/modules";
import { GlobalContext } from "../../context/Context";
import { checkIsEmpty } from "../../utils/validations";
import notificationObject from "../../components/Widgets/Notification/Notification";
import { FaShippingFast } from "react-icons/fa";
import InnerImageZoom from "react-inner-image-zoom";
import "./styles.css";
const EditProduct = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  /**End of code addition by Unnati Bajaj on 23-06-2024
   * Reason -To scroll to the top when component loads
   */
  const swiperRef = useRef(null);
  const { identifier } = useParams();
  const [products, setProducts] = useState([]);
  const [selectedColor, setSelectedColor] = useState("");
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [availableSizes, setAvailableSizes] = useState({});
  const [selectedSize, setSelectedSize] = useState(null);
  const [selectedProductDetails, setSelectedProductDetails] = useState({});
  const [quantity, setQuantity] = useState(1);
  const [availabilityMessage, setAvailabilityMessage] = useState("");
  const [quantityMessage, setQuantityMessage] = useState("");
  const [colorError, setColorError] = useState("");
  const [sizeError, setSizeError] = useState("");
  const [patchSelection, setPatchSelection] = useState("");
  const [embroiderSelection, setEmbroiderSelection] = useState("");
  const { refreshCartData, setCartData } = useContext(GlobalContext);
  const { user } = useContext(GlobalContext);
  const navigate = useNavigate();
  const images = [
    selectedProductDetails.image1,
    selectedProductDetails.image2,
    selectedProductDetails.image3,
    selectedProductDetails.image4,
    selectedProductDetails.image5,
  ].filter(Boolean);
  const location = useLocation();
  /**Code added by Unnati on 03-04-2024
   * Reason-To handle change when size is selected
   */
  const handleSelectChange = (size) => {
    setSelectedSize(size);
    setQuantityMessage("");
    setQuantity(1);
    const stock = availableSizes[size];
    updateAvailabilityMessage(size, stock);

    /**Code added by Unnati on 24-08-2024
     * Reason-Added quantity message
     */

    /**End of code addition by Unnati on 24-08-2024
     * Reason-Added quantity message
     */
  };

  /**End of code addition by Unnati on 03-04-2024
   * Reason-To handle change when size is selected
   */

  /**Code commented by Unnati on 01-07-2024
   * Reason-To handle previous click in image slider(It is not used currently)
   */
  // const handlePreviousClick = () => {
  //   setCurrentImageIndex(
  //     (prevIndex) => (prevIndex - 1 + images.length) % images.length
  //   );
  // };
  /**End of code addition by Unnati on 01-07-2024
   * Reason-To handle previous click in image slider(It is not used currently)
   */
  /**Code commented by Unnati on 01-07-2024
   * Reason-To handle previous click in image slider(It is not used currently)
   */
  // const handleNextClick = () => {
  //   setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length);
  // };
  /**End of code comment by Unnati on 01-07-2024
   * ReasonTo handle previous click in image slider(It is not used currently)
   */
  /**Code added by Unnati on 01-07-2024
   * Reason-To handle increment while entering quantity
   */
  const handleIncrement = () => {
    if (!selectedSize) {
      setQuantityMessage("Please select a size before adjusting the quantity.");
      return;
    }
    setAvailabilityMessage("");
    const stock = availableSizes[selectedSize];
    if (quantity < stock) {
      setQuantity(quantity + 1);
      setQuantityMessage(" ");
    } else {
      setQuantityMessage(`Only ${stock} items available in ${selectedSize}.`);
    }
  };
  /**End of code addition by Unnati on 01-07-2024
   * Reason-To handle increment while entering quantity
   */
  /**Code added by Unnati on 01-07-2024
   * Reason-To handle decrement while entering quantity
   */
  const handleDecrement = () => {
    if (!selectedSize) {
      setQuantityMessage("Please select a size before selecting the quantity.");
      return;
    }
    setAvailabilityMessage("");
    if (quantity > 1) {
      setQuantity(quantity - 1);
      QuantityMessage(selectedSize, availableSizes[selectedSize]);
    }
  };
  /**End of code addition by Unnati on 01-07-2024
   * Reason-To handle decrement while entering quantity
   */
  /**Code commented by Unnati on 23-06-2024
   * Reason-Previously used to handle thumbnail picture click
   */
  // const handleThumbnailClick = (image) => {
  //   setLargeImage(image);
  //   setActiveThumbnail(image);
  // };
  /**End of code comment by Unnati on 23-06-2024
   * Reason-Previously used to handle thumbnail picture click
   */
  /**Code added by Unnati on 03-04-2024
   * Reason-To add slider functionality
   */
  useEffect(() => {
    if (swiperRef.current) {
      swiperRef.current.slideTo(currentImageIndex);
    }
  }, [currentImageIndex]);
  /**End of code addition by Unnati on 03-04-2024
   * Reason-To add slider functionality
   */

  /**Code added by Unnati Bajaj on 23-06-2024
   * Reason -To get products when the component loads
   */
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        let fetchedProducts;

        const response = await editProductDetail(identifier);
        setProducts(response.products || []);

        /**Code added by Unnati on 23-06-2024
         * Reason-To initialise the fields when redirected to this product detail page
         */
        if (fetchedProducts.length > 0) {
          setSelectedColor(fetchedProducts[0].color);
          setSelectedProductDetails(fetchedProducts[0]);
          const sizes = {
            XS: fetchedProducts[0].XS,
            S: fetchedProducts[0].S,
            M: fetchedProducts[0].M,
            L: fetchedProducts[0].L,
            XL: fetchedProducts[0].XL,
            XXL: fetchedProducts[0].XXL,
            XXXL: fetchedProducts[0].XXXL,
          };
          setAvailableSizes(sizes);
          /*Code commented  by Unnati on 23-06-2024
           *Reason-This code is not in use currently
           */
          // setLargeImage(fetchedProducts[0].image1);
          // setActiveThumbnail(fetchedProducts[0].image1);

          // const productThumbnails = fetchedProducts.map((product) => ({
          //   image: product.image1,
          //   color: product.color,
          // }));
          // setThumbnails(productThumbnails);
          /*End of code commented  by Unnati on 23-06-2024
           *Reason-This code is not in use currently
           */
        }
        /**End of code addition by Unnati on 23-06-2024
         * Reason-To initialise the product when redirected to this product detail page
         */
      } catch (error) {
        console.error("Error fetching product:", error.message);
      }
    };

    fetchProduct();
  }, [identifier]);
  /**End of code addition by Unnati Bajaj on 23-06-2024
   * Reason -To get products when the component loads
   */
  // useEffect(() => {
  //   const fetchProduct = async () => {
  //     try {
  //       // Check if the user came from the View Cart page
  //       if (location.state?.from === 'viewCart') {
  //         const response = await editProductDetail(identifier);
  //         setProducts(response.product)
  //       }
  //     } catch (error) {
  //       console.error("Error fetching product:", error.message);
  //     }
  //   };

  //   fetchProduct();
  // }, [identifier, location.state]);
  /**Code added by Unnati on 23-06-2024
   *Reason-To select color and show the available sizes
   */
  const handleColorSelect = (color) => {
    setSelectedColor(color);
    const selectedProduct = products.find((product) => product.color === color);
    setSelectedProductDetails(selectedProduct);
    const sizes = {
      XS: selectedProduct.XS,
      S: selectedProduct.S,
      M: selectedProduct.M,
      L: selectedProduct.L,
      XL: selectedProduct.XL,
      XXL: selectedProduct.XXL,
      XXXL: selectedProduct.XXXL,
    };

    setAvailableSizes(sizes);

    if (selectedSize) {
      const stock = sizes[selectedSize];
      updateAvailabilityMessage(selectedSize, stock);
      /**Code added by Unnati on 24-08-2024
       * Reason-Added quantity message
       */
      QuantityMessage(selectedSize, stock);
      /**End of code addition by Unnati on 24-08-2024
       * Reason-Added quantity message
       */
    }
  };
  /**End of code addition by Unnati on 23-06-2024
   *Reason-To select color and show the available sizes
   */

  /**Code added by Unnati on 04-07-2024
   * Reason -To check the stock and display the message accordingly
   */
  const updateAvailabilityMessage = (size, stock) => {
    if (stock === 0) {
      setAvailabilityMessage(`${size} is not available`);
    } else if (stock < 10) {
      setAvailabilityMessage(`Only a few left in ${size}`);
    } else {
      setAvailabilityMessage("");
    }
  };
  /**End of code addition by Unnati on 04-07-2024
   * Reason -To check the stock and display the message accordingly
   */
  const QuantityMessage = (size, stock) => {
    if (stock === 0) {
      setQuantityMessage(" ");
    } else if (stock < 10) {
      setQuantityMessage(`Only ${stock} left in ${size}`);
    }
  };
  /**Code added by Unnati on 28-08-2024
   * Reason-To check is size is available or not
   */
  const isSizeAvailable = (size) => {
    return availableSizes[size] > 0;
  };
  /**End of code addition  by Unnati on 28-08-2024
   * Reason-To check is size is available or not
   */

  {
    /**Code added by Unnati on 23-06-2024
     *Reason-Created a set of unique colors and maps ieach product to its color*/
  }
  const uniqueColors = [...new Set(products.map((product) => product.color))];
  {
    /**End of code addition by Unnati on 23-06-2024
     *Reason-Created a set of unique colors and maps ieach product to its color*/
  }
  {
    /**Code added by Unnati on 03-07-2024
     *Reason -To validate input on submit */
  }
  const isValidOnSubmit = () => {
    if (checkIsEmpty(selectedColor)) {
      setColorError("Please select a color.");
      return false;
    }
    if (checkIsEmpty(selectedSize)) {
      setSizeError("Please select a size.");
      return false;
    }
    return true;
  };

  /**End of code addition by Unnati on 03-07-2024
   *Reason -To validate input on submit */

  /**Code added by Unnati on 03-07-2024
   *Reason -To post add to cart details */
  /**Code added by Unnati on 30-07-2024
   * Reason-To store current date and time in variable
   */
  let currentTimeAndDate = Date.now();
  /**End of code addition by Unnati on 30-07-2024
   * Reason-To store current date and time in variable
   */
  const addToCartDetails = async (e) => {
    e.preventDefault();
    if (isValidOnSubmit()) {
      const data = {
        product: selectedProductDetails.id,
        XS: selectedSize === "XS" ? quantity : null,
        S: selectedSize === "S" ? quantity : null,
        M: selectedSize === "M" ? quantity : null,
        L: selectedSize === "L" ? quantity : null,
        XL: selectedSize === "XL" ? quantity : null,
        XXL: selectedSize === "XXL" ? quantity : null,
        XXXL: selectedSize === "XXXL" ? quantity : null,
        user: user && user.id ? user.id : null,
        color: selectedProductDetails.color,
        sales_rate: selectedProductDetails.sales_rate,
        image1: selectedProductDetails.image1,
        name: selectedProductDetails.name,
        /**Code added by Unnati on 30-07-2024
         * Reason-Added updated and created at
         */
        created_at: currentTimeAndDate,
        updated_at: currentTimeAndDate,
        /**End of code addition by Unnati on 30-07-2024
         * Reason-Added updated and created at
         */
        /**Code added by Unnati on 11-09-2024
         * Reason-Added patches and embroider for each sizes
         */
        xs_patches:
          selectedSize === "XS"
            ? patchSelection === "Yes"
              ? true
              : false
            : null,
        s_patches:
          selectedSize === "S"
            ? patchSelection === "Yes"
              ? true
              : false
            : null,
        m_patches:
          selectedSize === "M"
            ? patchSelection === "Yes"
              ? true
              : false
            : null,
        l_patches:
          selectedSize === "L"
            ? patchSelection === "Yes"
              ? true
              : false
            : null,
        xl_patches:
          selectedSize === "XL"
            ? patchSelection === "Yes"
              ? true
              : false
            : null,
        xxl_patches:
          selectedSize === "XXL"
            ? patchSelection === "Yes"
              ? true
              : false
            : null,
        xxxl_patches:
          selectedSize === "XXXL"
            ? patchSelection === "Yes"
              ? true
              : false
            : null,

        xs_embroider:
          selectedSize === "XS"
            ? embroiderSelection === "Yes"
              ? true
              : false
            : null,
        s_embroider:
          selectedSize === "S"
            ? embroiderSelection === "Yes"
              ? true
              : false
            : null,
        m_embroider:
          selectedSize === "M"
            ? embroiderSelection === "Yes"
              ? true
              : false
            : null,
        l_embroider:
          selectedSize === "L"
            ? embroiderSelection === "Yes"
              ? true
              : false
            : null,
        xl_embroider:
          selectedSize === "XL"
            ? embroiderSelection === "Yes"
              ? true
              : false
            : null,
        xxl_embroider:
          selectedSize === "XXL"
            ? embroiderSelection === "Yes"
              ? true
              : false
            : null,
        xxxl_embroider:
          selectedSize === "XXXL"
            ? embroiderSelection === "Yes"
              ? true
              : false
            : null,
        /**End of code addition by Unnati on 12-09-2024
         * Reason-Added patches and embroider
         */
      };

      /**Code added by Unnati on 05-07-2024
       *Reason-To check whether user is logged in or not*/

      if (user && user.id) {
        data.user = user.id;
        try {
          /**Code added by Unnati on 10-07-2024
           *Reason-To check if the product exist already or not
           */

          const response = await checkIfProductExistsInCart(
            selectedProductDetails.id
          );

          /**End of code addition by Unnati on 10-07-2024
           *Reason-To check if the product exist already or not
           */

          /**Code added by Unnati on 10-07-2024
           *Reason-If product exists then update the cart
           */

          if (response.exists === false) {
            const addResponse = await addToCart(data);
            /**Code added by Unnati on 26-07-2024
             * Reason-To store cartdata in local storage
             */
            localStorage.setItem("cartData", JSON.stringify(addResponse));
            /**End of code addition by Unnati on 26-07-2024
             * Reason-To store cartdata in local storage
             */
            /**Code added by Unnati on 26-07-2024
             * Reason-To set cartdata in context
             */
            setCartData(addResponse);
            /**End of code addition by Unnati on 26-07-2024
             * Reason-To set cartdata in context
             */
            if (addResponse.success) {
              notificationObject.success("Product added to cart successfully");
              navigate("/checkout");
            } else if (addResponse.error) {
              notificationObject.error("Failed to add product to cart");
            }

            /**End of code addition by Unnati on 10-07-2024
             *Reason-If product exists then update the cart
             */
          } else {
            /**Code added by Unnati on 04-07-2024
             *Reason-To add products in the cart if it does not exists */

            const updateResponse = await updateCart(data);
            /**Code added by Unnati on 27-07-2024
             * Reason-To update cartdata in local storage
             */
            localStorage.setItem(
              "cartData",
              JSON.stringify(updateResponse.cartData)
            );
            /**End of code addition by Unnati on 27-07-2024
             * Reason-To update cartdata in local storage
             */
            /**Code added by Unnati on 27-07-2024
             * Reason-To set updated cartdata in context
             */
            setCartData(updateResponse.cartData);
            /**End of code addition by Unnati on 27-07-2024
             * Reason-To set updated cartdata in context
             */
            if (updateResponse.success) {
              notificationObject.success("Cart updated successfully");
              navigate("/checkout");
            } else if (updateResponse.error) {
              notificationObject.error("Failed to update cart");
            }
          }
          {
            /**End of Code addition by Unnati on 04-07-2024
             *Reason-To add products in the cart if it does not exists */
          }

          {
            /**End of Code addition by Unnati on 04-07-2024
             *Reason-To add products in the cart if it does not exists */
          }
        } catch (error) {
          notificationObject.error("An error occurred while updating the cart");
        }

        /**End of code addition by Unnati on 05-07-2024
         *Reason-To check whether user is logged in or not*/
      } else {
        /**Code added by Unnati on 05-05-2024
         * Reason-To store details in local storage if user is not logged in
         */
        const cartData = localStorage.getItem("cartData")
          ? JSON.parse(localStorage.getItem("cartData"))
          : [];

        const updateCartData = (cartData, data) => {
          let doesItemExist = false;
          const updatedCartData = cartData.map((cartItem) => {
            if (cartItem.product === data.product) {
              doesItemExist = true;
              {
                /**Code added by Unnati on 28-08-2024
                 * Reason-To update sizes only not all other fields
                 */
              }
              return {
                ...cartItem,
                ...Object.keys(data).reduce((acc, key) => {
                  if (
                    key !== "product" &&
                    key !== "color" &&
                    key !== "created_at" &&
                    key !== "embroider_text" &&
                    key !== "image1" &&
                    key !== "name" &&
                    key !== "patches" &&
                    key !== "sales_rate" &&
                    key !== "updated_at" &&
                    key !== "user" &&
                    data[key] !== null
                  ) {
                    acc[key] = (cartItem[key] || 0) + data[key];
                  }
                  return acc;
                }, {}),
              };
            }
            {
              /**End of code addition by Unnati on 28-08-2024
               * Reason-To update sizes only not all other fields
               */
            }
            return cartItem;
          });
          if (!doesItemExist) {
            return [...cartData, data];
          }

          return updatedCartData;
        };

        const updatedCartData = updateCartData(cartData, data);
        localStorage.setItem("cartData", JSON.stringify(updatedCartData));
        setCartData(updatedCartData);
        refreshCartData();
        notificationObject.success("Product added to cart successfully");
      }
      /**End of code addition by Unnati on 05-05-2024
       * Reason-To store details in local storage if user is not logged in
       */
    }
    /**Code added by Unnati on 25-08-2024
     * Reason-Clear form after add to cart button
     */
    setPatchSelection("");
    setEmbroiderSelection("");
    setQuantity(1);
    setSelectedSize("");
    setAvailabilityMessage("");
    setQuantityMessage("");
    /**End of code additon  by Unnati on 25-08-2024
     * Reason-Clear form after add to cart button
     */
  };
  {
    /**End of code addition by Unnati on 03-07-2024
     *Reason -To post add to cart details */
  }
  {
    /**Code added by Unnati on 03-07-2024
     *Reason-To handle submit when clicked on add to cart button */
  }
  const handleSubmit = (e) => {
    e.preventDefault();
    addToCartDetails(e);
  };
  {
    /**End of code addition by Unnati on 03-07-2024
     *Reason-To handle submit when clicked on add to cart button */
  }
  const handleQuantityChange = (e) => {
    const value = parseInt(e.target.value, 10);
    const stock = availableSizes[selectedSize];
    if (value <= availableSizes[selectedSize]) {
      setQuantity(value);
    } else {
      setAvailabilityMessage(`Only ${stock} items left in ${selectedSize}.`);
    }
  };
  return (
    <div>
      <div className={EditProductStyles.pageFrame}>
        <div className={EditProductStyles.pageContainer}>
          <div className={EditProductStyles.product}>
            <div className={EditProductStyles.imageContainer}>
              {/**Code added by Unnati on 01-07-2024
               *Reason To display product images by sliding */}
              <Swiper
                navigation={true}
                modules={[Navigation]}
                className={EditProductStyles.mySwiper}
                onSwiper={(swiper) => {
                  swiperRef.current = swiper;
                }}
                onSlideChange={(swiper) =>
                  setCurrentImageIndex(swiper.activeIndex)
                }
              >
                {images.map((image, index) => (
                  <SwiperSlide key={index}>
                    <InnerImageZoom
                      src={
                        image
                          ? `${config.baseURL}${image}`
                          : "https://via.placeholder.com/400"
                      }
                      /**Code added by Unnati on 13-09-2024
                       *Reason-To have zoom functionality in images */
                      /**Code modified by Unnati on 20-09-2024
                 Reason-Need to change the image section designing */
                      zoomSrc={
                        image
                          ? `${config.baseURL}${image}`
                          : "https://via.placeholder.com/400"
                      }
                      zoomType="hover"
                      /**End of code addition by Unnati on 13-09-2024
                       *Reason-To have zoom functionality in images */
                      className={EditProductStyles.largeImage}
                    />
                  </SwiperSlide>
                ))}
              </Swiper>
              {/**End of code addition by Unnati on 01-07-2024
               *Reason To display product images by sliding */}
              <div className={EditProductStyles.thumbnailContainer}>
                {images.map((image, index) => (
                  <img
                    key={index}
                    src={
                      image
                        ? `${config.baseURL}${image}`
                        : "https://via.placeholder.com/100"
                    }
                    alt={`Thumbnail ${index + 1}`}
                    className={`${EditProductStyles.thumbnailImage} ${
                      index === currentImageIndex
                        ? EditProductStyles.activeThumbnail
                        : ""
                    }`}
                    onClick={() => setCurrentImageIndex(index)}
                  />
                ))}
              </div>
            </div>
            {/**End of code modification by Unnati on 20-09-2024
       Reason-Need to change the image section designing */}
            <div className={EditProductStyles.productInfo}>
              <h1 className={EditProductStyles.productName}>
                {selectedProductDetails.name}
              </h1>

              <p className={EditProductStyles.productDescription}>
                {selectedProductDetails.description}
              </p>
              {/**Code added by Unnati on 12-09-2024
               *Reason-Added category and brand */}
              <p>Category:{selectedProductDetails.category}</p>
              <p>Brand:{selectedProductDetails.brand}</p>
              {/**End of code addition by Unnati on 12-09-2024
               *Reason-Added category and brand */}
              <div className={EditProductStyles.title}>
                <p className={EditProductStyles.productPrice}>
                  ${selectedProductDetails.sales_rate}
                </p>
              </div>
              <div className={EditProductStyles.productOptions}>
                <div className={EditProductStyles.productColors}>
                  {/**Code added by Unnati on 23-05-2024
                   *Reason-To map product to according to its color */}
                  {uniqueColors.map((color) => (
                    <div
                      key={color}
                      className={`${EditProductStyles.colorOption} ${
                        selectedColor === color
                          ? EditProductStyles.activeColorOption
                          : ""
                      }`}
                      style={{ backgroundColor: color }}
                      onClick={() => handleColorSelect(color)}
                    ></div>
                  ))}
                  {/**End of code addition by Unnati on 23-05-2024
                   *Reason-To map product to according to its color */}
                </div>
                {colorError && (
                  <p className={EditProductStyles.formInputError}>
                    {colorError}
                  </p>
                )}
                <div className={EditProductStyles.productSizes}>
                  <div className={EditProductStyles.sizeMessage}>
                    <label htmlFor="sizeBoxes">Size</label>

                    <p className={EditProductStyles.availabilityMessage}>
                      {availabilityMessage}
                    </p>
                  </div>

                  {/**Code added by Unnati on 28-08-2024
                   * Reason-Changed the UI for size display
                   */}
                  <div className={EditProductStyles.sizeBoxes}>
                    {["XS", "S", "M", "L", "XL", "XXL", "XXXL"].map((size) => (
                      <div
                        key={size}
                        className={`${EditProductStyles.sizeBox} ${
                          selectedSize === size
                            ? EditProductStyles.selectedSizeBox
                            : ""
                        } ${!isSizeAvailable(size) ? EditProductStyles.unavailableSizeBox : ""}`}
                        onClick={() =>
                          isSizeAvailable(size) && handleSelectChange(size)
                        }
                      >
                        {size}
                      </div>
                    ))}
                  </div>
                  {/**End of code addition by Unnati on 28-08-2024
                   * Reason-Changed the UI for size display
                   */}
                </div>

                {sizeError && (
                  <p className={EditProductStyles.formInputError}>
                    {sizeError}
                  </p>
                )}
                {/**Code added by Unnati on 12-09-2024
                 *Reason-Modified the sequence */}
                <div className={EditProductStyles.quantityContainer}>
                  <div className={EditProductStyles.quantity}>
                    <label>Qty</label>
                  </div>
                  <div
                    className={EditProductStyles.quantityInput}
                    onClick={QuantityMessage}
                  >
                    <p
                      className={EditProductStyles.quantityButton}
                      onClick={handleDecrement}
                    >
                      -
                    </p>
                    <input
                      type="number"
                      inputMode="numeric"
                      className={EditProductStyles.quantityNumber}
                      value={quantity}
                      onChange={handleQuantityChange}
                      onPaste={(e) => e.preventDefault()}
                      onCopy={(e) => e.preventDefault()}
                    />
                    <p
                      className={EditProductStyles.quantityButton}
                      onClick={handleIncrement}
                    >
                      +
                    </p>
                  </div>
                </div>
                {/**Code added by Unnati on 25-08-2024
                 * Reason-To display quantity message
                 */}
                <p className={EditProductStyles.availabilityMessage}>
                  {quantityMessage}
                </p>
                {/**End of code addition by Unnati on 25-08-2024
                 * Reason-To display quantity message
                 */}
                {/**Code added by Unnati on 12-09-2024
                 *Reason-To add shipping days */}
                {selectedProductDetails.shipping_days &&
                  selectedProductDetails.shipping_days.length > 0 && (
                    <div className={EditProductStyles.shippingDays}>
                      <div>
                        <FaShippingFast />
                      </div>
                      <div>
                        Get it within {selectedProductDetails.shipping_days}{" "}
                        days
                      </div>
                    </div>
                  )}

                {/**End of code addition by Unnati on 12-09-2024
                 *Reason-To add shipping days */}
                {/**End of code addition by Unnati on 12-09-2024
                 *Reason-Modified the sequence */}
                <div className={EditProductStyles.productSizes}>
                  <label>Add Patches to Shirt?</label>
                  <select
                    className={EditProductStyles.sizeDropdown}
                    value={patchSelection}
                    onChange={(e) => setPatchSelection(e.target.value)}
                  >
                    <option value={"Please select"}>--Please Select--</option>
                    <option value={"Yes"}>Yes</option>
                    <option value={"No"}>No</option>
                  </select>
                </div>
                <div className={EditProductStyles.productSizes}>
                  <label>Embroider Text on Right Chest?</label>
                  <select
                    className={EditProductStyles.sizeDropdown}
                    /**Code added by Unnati on 25-08-2024
                     * Reason-Added on change in embroider section
                     */
                    onChange={(e) => setEmbroiderSelection(e.target.value)}
                    /**End of code addition by Unnati on 25-08-2024
                     * Reason-Added on change in embroider section
                     */
                  >
                    <option value={"Please select"}>--Please Select--</option>
                    <option value={"Yes"}>Yes</option>
                    <option value={"No"}>No</option>
                  </select>
                </div>
              </div>
              <div className={EditProductStyles.addToCart}>
                <button
                  className={EditProductStyles.addToCartButton}
                  onClick={handleSubmit}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
          {/**Code added by Unnati on 01-07-2024
           *Reason-To show product description like features,product specifications */}
          {selectedProductDetails.details && (
            <div className={EditProductStyles.productInfoDetails}>
              <h2>Product Details</h2>
              <ul>
                {selectedProductDetails.details.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>
          )}
          {/**End of code addition by Unnati on 01-07-2024
           *Reason-To show product description like features,product specifications */}
        </div>
      </div>
    </div>
  );
};

export default EditProduct;
