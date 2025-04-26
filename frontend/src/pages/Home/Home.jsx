/**
 * Created by - Ashish Dewangan on 23-05-2024
 * Reason - Created home page
 */
import React, { useContext, useEffect, useState ,useRef} from "react";
import {
  addToWishListAPI,
  getHomePageDetails,
  removeProductFromWishListAPI,
  getProductDetails,
  checkIfProductExistsInCart,
  updateCart,
  addToCart,
} from "../../Api/services";
import homeStyle from "./Home.module.css";
import { Link, useLocation, useNavigate } from "react-router-dom";
import config from "../../Api/config";
import "./carousel.min.css";
import { Carousel } from "react-responsive-carousel";
import { calculateDiscountFromProduct } from "../../utils/discountedPrices";
import Rating from "../../components/Rating/Rating";
import { MdFavorite, MdFavoriteBorder } from "react-icons/md";
import { GlobalContext } from "../../context/Context";
import notificationObject from "../../components/Widgets/Notification/Notification";
import {checkIsEmpty} from "../../utils/validations";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";
import { IoCloseSharp } from "react-icons/io5";
const Home = () => {
  const [homePage, setHomePage] = useState([]);
  const location = useLocation();
  const [selectedWishListIcon, setSelectedWishListIcon] = useState(false);
  // Added by - Ashlekh on 20-11-2024
  // Reason - To import variables from context
  const { user, wishListData, setWishListData } = useContext(GlobalContext);
  const navigate = useNavigate();
  const [isWishListed, setIsWishListed] = useState(false);
  const [homePageBestSellingProducts, setHomePageBestSellingProducts] =
    useState([]);
  const [wishlistStatus, setWishlistStatus] = useState({});
  // End of code - Ashlekh on 20-11-2024
  // Reason - To import variables from context
  // Added by - Ashlekh on 19-12-2024
  // Reason - useState for loader
  const [isLoading, setIsLoading] = useState(true);
  // End of code - Ashlekh on 19-12-2024
  // Reason - useState for loader
  const [showProductModal, setShowProductModal] = useState(false);
  const [products, setProducts] = useState([]);
  const [selectedItem, setSelectedItem] = useState(null);
  const [selectedColor, setSelectedColor] = useState("");
  const [availableSizes, setAvailableSizes] = useState({});
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedSize, setSelectedSize] = useState("free_size");
  const [notAvaible,setNotAvaible]= useState("");
  const [quantityMessage, setQuantityMessage] = useState("");
  const [availabilityMessage, setAvailabilityMessage] = useState("");
  const [quantity, setQuantity] = useState(1);
 const [validationMessage, setValidationMessage] = useState("");
 const [sizeError, setSizeError] = useState("");
  const [patchSelection, setPatchSelection] = useState("");
  const [embroiderSelection, setEmbroiderSelection] = useState("");
  const [colorError, setColorError] = useState("");
  const [showMoreBestseller, setShowMoreBestseller] = useState(false);
  const [showMoreFeatured, setShowMoreFeatured] = useState(false);
  const featuredproductsContainerRef = useRef(null); 
  const featuredtopRef = useRef(null);
  const bestsellerproductsContainerRef =useRef(null);
  const bestsellertopRef= useRef(null);
  /**Code added by Unnati on 13-01-2025
    *Reason-To handle featured products for view more
    */
  const handleFeaturedProductsViewMoreClick = () => {
    setShowMoreFeatured(!showMoreFeatured);

    if (showMoreFeatured && featuredtopRef.current) {
      featuredtopRef.current.scrollIntoView({ behavior: "smooth" });
    } else if (!showMoreFeatured && featuredproductsContainerRef.current) {
      featuredproductsContainerRef.current.scrollIntoView({ behavior: "smooth" });
    }
  };
  /**End of code addition by Unnati on 13-01-2025
    *Reason-To handle featured products for view more
    */
   /**Code added by Unnati on 13-01-2025
    *Reason-To handle bestseller products for view more
    */
  const handleBestsellerProductsViewMoreClick = () => {
    setShowMoreBestseller(!showMoreBestseller);

    if (showMoreBestseller && bestsellertopRef.current) {
      bestsellertopRef.current.scrollIntoView({ behavior: "smooth" });
    } else if (!showMoreBestseller && bestsellerproductsContainerRef.current) {
      bestsellerproductsContainerRef.current.scrollIntoView({ behavior: "smooth" });
    }
  };
    /**End of code addition by Unnati on 13-01-2025
    *Reason-To handle bestseller products for view more
    */
  const {
      refreshCartData,
      setCartData,
    } = useContext(GlobalContext);
  const [formData, setFormData] = useState({
        logo: false,
        patches: false,
        security_batches: false,
        embroider: false,
        customization_comment: "",
        logo_price: "",
        patches_price: "",
        security_batches_price: "",
        embroider_price: "",
        after_customization_product_price: "",
      });
      let currentTimeAndDate = Date.now();   
      /**Code added by Unnati on 06-01-2025
       * Reason-Added handle change 
       */
      const handleChange = (e) => {
        const { name, type, value, checked } = e.target;
        setFormData((prev) => ({
          ...prev,
          [name]: type === "checkbox" ? checked : value,
        }));
        if (type === "checkbox" && checked) {
          setValidationMessage("");
        }
      };
      /**End of code addition by Unnati on 06-01-2025
       * Reason-Added handle change 
       */
       /**Code added by Unnati on 29-12-2024
         * Reason-To select size by default
         */
        useEffect(() => {
          /**Code modified by Unnati on 30-12-2024
           * Reason-Added sizes XS and S
           */
          const firstAvailableSize = ["M", "L", "XL", "XXL", "XXXL","S","XS"].find(
            (size) => isSizeAvailable(size)
          );
          /**Code added by Unnati on 12-01-2025
           * Reason-Added condition for free size 
           */
          if(selectedProduct?.is_free_size){
            setSelectedSize("free_size")
          }
          if(!selectedProduct?.is_free_size)
          {
            setSelectedSize(null)
          }
          /**End of code addition by Unnati on 12-01-2025
           * Reason-Added condition for free size 
           */
          /**End of code addition by Unnati on 30-12-2024
           * Reason-Added sizes XS and S
           */
          if (firstAvailableSize) {
            setSelectedSize(firstAvailableSize);
          }
        }, [availableSizes]);
          /**End of code addition by Unnati on 29-12-2024
         * Reason-To select size by default
         */
      /**Code added by Unnati on 06-01-2025
       * Reason-Added handle quantity change 
       */
  const handleQuantityChange = (e) => {
    const value = parseInt(e.target.value, 10);
    const stock = availableSizes[selectedSize];
    if (!selectedSize) {
      setAvailabilityMessage("Please select a size first.");
      setQuantity(1);
      return;
    }
    if (!isNaN(value) && value > 0) {
      if (value <= stock) {
        setQuantity(value);
        setAvailabilityMessage("");
      } else {
        setAvailabilityMessage(`Only ${stock} items left in ${selectedSize}.`);
      }
    } else {
      setQuantity(1);
      setAvailabilityMessage("Quantity cannot be less than 1.");
    }
  };
   /**End of code addition by Unnati on 06-01-2025
       * Reason-Added handle quantity change 
       */
       /**Code added by Unnati on 06-01-2025
       * Reason-Added handle color select 
       */
  const handleColorSelect = (color) => {
    setSelectedColor(color);
    const selectedProduct = products.find((product) => product.color === color);
    setSelectedProduct(selectedProduct);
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
      QuantityMessage(selectedSize, stock);
    
    }
    setSelectedSize("");
    setFormData((prev) => ({
      ...prev,
      logo: false,
      patches: false,
      security_batches : false,
      embroider : false,
      logo_price: "",
      patches_price: "",
      security_batches_price: "",
      embroider_price: "",
      after_customization_product_price: "",
      customization_comment: "",
    }));
    setAvailabilityMessage("")
    setQuantityMessage("")
  };
  /**End of code addition Unnati on 06-01-2025
       * Reason-Added handle color select 
       */
      /**Code added by Unnati on 06-01-2025
       * Reason-Added isSizeAvailable
       */
  const isSizeAvailable = (size) => {
    return availableSizes[size] > 0;
  };
   /**End of code addition by Unnati on 06-01-2025
       * Reason-Added isSizeAvailable
       */
       /**Code added by Unnati on 06-01-2025
       * Reason-Added handle select change
       */
  const handleSelectChange = (size) => {
    setSelectedSize(size);
    setQuantityMessage("");
    setQuantity(1);
    const stock = availableSizes[size];
    updateAvailabilityMessage(size, stock);
    setSizeError("");
    setFormData((prev) => ({
      ...prev,
      logo: false,
      patches: false,
      security_batches : false,
      embroider : false,
      logo_price: "",
      patches_price: "",
      security_batches_price: "",
      embroider_price: "",
      after_customization_product_price: "",
      customization_comment: "",
    }));
 
  };
  /**End of code addition by Unnati on 06-01-2025
       * Reason-Added handle select change
       */
  /**Code commented by Unnati on 27-05-2024
   * Reson -To handle user logout by removing tokens from local storage
   */
  // const navigate = useNavigate();
  // const handleLogout = () => {
  //   localStorage.removeItem("access");
  //   localStorage.removeItem("refresh");
  //   setUser({});
  //   navigate("/login");
  // };
  /**End of code comment by Unnati on 27-05-2024
   * Reson -To handle user logout by removing tokens from local storage
   */
  /**Code added by Unnati on 05-08-2024
   * Reason-To get home page details when the component gets loaded
   */
  useEffect(() => {
    const fetchHomePageDetails = async () => {
      try {
        const data = await getHomePageDetails();
        setHomePage(data);
        // Added by - Ashlekh on 19-12-2024
        // Reason - When response comes from backend then, set the loader to false
        setIsLoading(false);
        // End of code - Ashlekh on 19-12-2024
        // Reason - When response comes from backend then, set the loader to false
      } catch (error) {
        console.error(error.message);
      }
    };
    fetchHomePageDetails();
  }, []);
  /**End of code addition by Unnati on 05-08-2024
   * Reason-To get home page details when the component gets loaded
   */
  /**Code commented by unnati on 07-08-2024
   * Reason-This code is not in use
   */
  // const [w, setW] = useState(window.innerWidth);
  // useLayoutEffect(() => {
  //   function updateSize() {
  //     var style = getComputedStyle(document.body)
  //     console.log(">............",(window.innerWidth))
  //     if(window.innerWidth>1000)
  //     setW(parseInt(window.innerWidth) -parseInt(getPropertyValue());
  //     else
  //     setW(1517)
  //   }
  //   window.addEventListener('resize', updateSize);
  //   updateSize();
  //   return () => window.removeEventListener('resize', updateSize);
  // }, []);
  /**End of code comment by unnati on 07-08-2024
   * Reason-This code is not in use
   */

  /**Code added by Unnati on 19-09-2024
   * Reason-Added window.scrollTo
   */
  useEffect(() => {
    setTimeout(() => {
      window.scrollTo(0, 0);
    }, 0);
  }, [location]);
  /**End of code addition by Unnati on 19-09-2024
   * Reason-Added window.scrollTo
   */
  /**
   * Added by - Ashlekh on 20-11-2024
   * Reason - To add/remove products in wishlist
   */
  useEffect(() => {
    const newWishlistStatus = {};
    wishListData?.forEach((item) => {
      const key = `${item.product_id}-${item.color}`;
      newWishlistStatus[key] = true;
    });
    setWishlistStatus(newWishlistStatus);
  }, [wishListData]);
  const handleToggleWishList = async (user, product) => {
    if (user.id == null || user.id == undefined) {
      navigate("/login");
      return;
    } else {
      const productKey = `${product.product_id}-${product.color}`;
      try {
        if (wishlistStatus[productKey]) {
          const response = await removeProductFromWishListAPI(
            user.id,
            product?.product_id,
            product?.color
          );
          localStorage.setItem(
            "wishListData",
            JSON.stringify(response.wishlist)
          );
          setWishListData(response.wishlist);
          if (response?.message) {
            setWishlistStatus((prev) => ({
              ...prev,
              [productKey]: false,
            }));
            notificationObject.success(
              "Product successfully removed from wishlist"
            );
          }
        } else {
          const response = await addToWishListAPI(
            user.id,
            product?.product_id,
            product?.color
          );
          localStorage.setItem(
            "wishListData",
            JSON.stringify(response?.wishlist_data)
          );
          setWishListData(response?.wishlist_data);
          if (response?.message == "Success") {
            setWishlistStatus((prev) => ({
              ...prev,
              [productKey]: true,
            }));
            notificationObject.success(
              "Product successfully added to wishlist"
            );
          } else if (response?.message == "Product Already in Wishlist") {
            notificationObject.success("Product is already in your wishlist");
          } else {
            notificationObject.error("Failed to add product to wishlist");
          }
        }
      } catch (error) {
        console.error("Error updating wishlist:", error);
      }
    }
  };
  /**
   * End of code - Ashlekh on 20-11-2024
   * Reason - To add/remove products in wishlist
   */
  /**Code added by Unnati on 06-01-2025
       * Reason-To handle product modal
       */
  const handleProductModal = async (product_id, color) => {
    setShowProductModal(true);
    setSelectedItem(product_id);
    const response = await getProductDetails(product_id, color);
    setProducts(response.products);
    const distintColor = [
      ...new Set(response.products.map((product) => product.color)),
    ];

    if (distintColor.length > 0) {
      setSelectedColor(distintColor[0]);
    }
    if (response.products.length > 0) {
      const sizes = {
        XS: response.products[0].XS,
        S: response.products[0].S,
        M: response.products[0].M,
        L: response.products[0].L,
        XL: response.products[0].XL,
        XXL: response.products[0].XXL,
        XXXL: response.products[0].XXXL,
        free_size:response.products[0].free_size,
      };
      setAvailableSizes(sizes);
      setSelectedProduct(response.products[0]);
    }
    if(selectedProduct?.is_free_size){
      setSelectedSize("free_size")
      handleSelectChange("free_size")
    }
  };
    /**End of code addition by Unnati on 06-01-2025
       * Reason-To handle product modal
       */
        /** code addition by Unnati on 06-01-2025
       * Reason-To update availability message
       */
  const updateAvailabilityMessage = (size, stock) => {
    if (stock === 0) {
      setAvailabilityMessage(`${size} is not available`);
    } else if (stock < 10) {
      /**Code modified by Unnati on 30-10-2024
       * Reason-Changed the message
       */
      setAvailabilityMessage(`Only a few quantity left in ${size}`);
      /*End of code modification by Unnati on 30-10-2024
       * Reason-Changed the message
       */
    } else {
      setAvailabilityMessage("");
    }
  };
  /** End of code addition by Unnati on 06-01-2025
       * Reason-To update availability message
       */
  /** code addition by Unnati on 06-01-2025
       * Reason-To have unique colors
       */    
  const uniqueColors = [...new Set(products.map((product) => product.color))];
  useEffect(() => {
    if (!selectedColor && uniqueColors.length > 0) {
      setSelectedColor(uniqueColors[0]);
    }
  }, [uniqueColors, selectedColor]);
    /**End of code addition by Unnati on 06-01-2025
       * Reason-To have unique colors
       */  

    /** code addition by Unnati on 06-01-2025
       * Reason-To close modal
       */    
  const closeModal = () => {
    setShowProductModal(false);
    /**Code added by Unnati on 12-01-2025
     * Reason-To clear message
     */
    setNotAvaible("")
    /**End of code addition by Unnati on 12-01-2025
     * Reason-To clear message
     */
  };
      /**End of code addition by Unnati on 06-01-2025
       * Reason-To close modal
       */ 
      /** code addition by Unnati on 06-01-2025
       * Reason-To handle increment
       */     
  const handleIncrement = () => {
   
    if (!selectedSize && !selectedProduct.is_free_size) {
     
      setQuantityMessage("Please select a size before adjusting the quantity.");
      return;
    }
 
    if(selectedProduct.is_free_size){
      setSelectedSize("free_size")
    }
   
    setAvailabilityMessage("");
    const stock = availableSizes[selectedSize];
    if (quantity < stock) {
      setQuantity(quantity + 1);
      setQuantityMessage(" ");
    } else {
      /**Code added by Unnati on 15-01-2025
       * Reason-Added free size
       */
      if(selectedProduct.is_free_size){
      setQuantityMessage('No Stock available for this item')
      }else{
        /**End of code addition by Unnati on 15-01-2025
       * Reason-Added free size
       */
      setQuantityMessage(`Only ${stock} items available in ${selectedSize}.`);
      }
      
    }
  };
  /**End of code addition by Unnati on 06-01-2025
   * Reason-To handle increment while entering quantity
   */
  /**Code added by Unnati on 06-01-2025
   * Reason-To handle decrement while entering quantity
   */
  const QuantityMessage = (size, stock) => {
    if (stock === 0) {
      setQuantityMessage(" ");
    } else if (stock < 10) {
      setQuantityMessage(`Only ${stock} left in ${size}`);
    }
  };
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
   
    else {
      setQuantityMessage("Quantity cannot be less than 1");
    }

  };
   /**End of code addition by Unnati on 06-01-2025
   * Reason-To handle decrement while entering quantity
   */
 /**Code added by Unnati on 06-01-2025
   * Reason-To check is valid on submit
   */
    const isValidOnSubmit = () => {
      if (checkIsEmpty(selectedColor)) {
        setColorError("Please select a color.");
        return false;
      }
      
      if (!selectedProduct.is_free_size && checkIsEmpty(selectedSize)) {
        setSizeError("Please select a size.");
        return false;
      }
  
      if (selectedProduct.is_free_size) {
        if (selectedProduct.free_size <= 0) {
          setSizeError("No stock available.");
          return false;
        }
      }
     
      return true;
    };
  /*End of code addition by Unnati on 06-01-2025
   * Reason-To check is valid on submit
   */
   /**Code added by Unnati on 06-01-2025
   * Reason-To addTocart details
   */
  const addToCartDetails = async (e) => {
    e.preventDefault();
   /**Code commented by Unnati on 12-01-2025
     * Reason-This code is not in use currently
     */
    // if(selectedProduct.is_free_size){
    //   setSelectedSize("free_size")
    // }
     /**End of code commented by Unnati on 12-01-2025
     * Reason-This code is not in use currently
     */
    // console.log("logo price",formData.logo_price)
    // const selectedProduct=products.filter((i)=>i.color==selectedColor)
    const {
      logo,
      patches,
      security_batches,
      embroider,
      customization_comment,
    } = formData;                        
    let basePrice = parseFloat(selectedProduct?.sales_rate) || 0;

    
    if(selectedProduct.sale_percentage){
      basePrice = selectedProduct?.sales_rate - ((selectedProduct?.sales_rate * selectedProduct?.sale_percentage)/100)

      
    }
    if (logo) {
      basePrice += parseFloat(selectedProduct.logo_price);
    }

    if (patches) {
      basePrice += parseFloat(selectedProduct.patches_price);
    }

    if (security_batches) {
      basePrice += parseFloat(selectedProduct.security_batches_price);
    }

    if (embroider) {
      basePrice += parseFloat(selectedProduct.embroider_price);
    } 
    let customizationPrice = basePrice;
    const formattedCustomizationPrice = isNaN(customizationPrice)
      ? "0.00"
      : customizationPrice.toFixed(2);   
      /**Code added by Unnati on 12-01-2025
       * Reason-To show message for unable product
       */
      if (selectedSize == null || selectedSize === undefined) {
        setNotAvaible("Product not available");
      }  
      /*End of code addition by Unnati on 12-01-2025
       * Reason-To show message for unable product
       */           
    if (isValidOnSubmit()) {

      const data = {
        product: selectedProduct.id,
        XS: selectedSize === "XS" ? quantity : null,
        S: selectedSize === "S" ? quantity : null,
        M: selectedSize === "M" ? quantity : null,
        L: selectedSize === "L" ? quantity : null,
        XL: selectedSize === "XL" ? quantity : null,
        XXL: selectedSize === "XXL" ? quantity : null,
        XXXL: selectedSize === "XXXL" ? quantity : null,
       
        free_size: selectedSize === "free_size" ? quantity : null,
        
        user: user && user.id ? user.id : null,
        color: selectedProduct.color,

       
        sales_rate: selectedProduct.sales_rate,
        

        image1: selectedProduct.image1,
        name: selectedProduct.name,
       
        created_at: currentTimeAndDate,
        updated_at: currentTimeAndDate,
      
        xs_patches:
          selectedSize === "XS"
            ? patchSelection === "Yes"
              ? true
              : false
            : false,
        s_patches:
          selectedSize === "S"
            ? patchSelection === "Yes"
              ? true
              : false
            : false,
        m_patches:
          selectedSize === "M"
            ? patchSelection === "Yes"
              ? true
              : false
            : false,
        l_patches:
          selectedSize === "L"
            ? patchSelection === "Yes"
              ? true
              : false
            : false,
        xl_patches:
          selectedSize === "XL"
            ? patchSelection === "Yes"
              ? true
              : false
            : false,
        xxl_patches:
          selectedSize === "XXL"
            ? patchSelection === "Yes"
              ? true
              : false
            : false,
        xxxl_patches:
          selectedSize === "XXXL"
            ? patchSelection === "Yes"
              ? true
              : false
            : false,

        xs_embroider:
          selectedSize === "XS"
            ? embroiderSelection === "Yes"
              ? true
              : false
            : false,
        s_embroider:
          selectedSize === "S"
            ? embroiderSelection === "Yes"
              ? true
              : false
            : false,
        m_embroider:
          selectedSize === "M"
            ? embroiderSelection === "Yes"
              ? true
              : false
            : false,
        l_embroider:
          selectedSize === "L"
            ? embroiderSelection === "Yes"
              ? true
              : false
            : false,
        xl_embroider:
          selectedSize === "XL"
            ? embroiderSelection === "Yes"
              ? true
              : false
            : false,
        xxl_embroider:
          selectedSize === "XXL"
            ? embroiderSelection === "Yes"
              ? true
              : false
            : false,
        xxxl_embroider:
          selectedSize === "XXXL"
            ? embroiderSelection === "Yes"
              ? true
              : false
            : false,

        
        after_customization_product_price:formattedCustomizationPrice,
        customization_comment: formData.customization_comment,
        logo: formData.logo,
        patches: formData.patches,
        security_batches: formData.security_batches,
        embroider: formData.embroider,
        logo_price: parseFloat(selectedProduct?.logo_price) || "0.00",
        patches_price: parseFloat(selectedProduct?.patches_price) || "0.00",
        security_batches_price: parseFloat(selectedProduct?.security_batches_price) || "0.00",
        embroider_price: parseFloat(selectedProduct?.embroider_price) || "0.00",
        size: selectedSize,
        quantity: quantity,
        // is_active : selectedProductDetails.is_active,
      };

      setFormData((prevState) => ({
        ...prevState,
        after_customization_product_price:
          formData.after_customization_product_price,
        customization_comment: formData.customization_comment,
        logo: formData.logo,
        patches: formData.patches,
        security_batches: formData.security_batches,
        embroider: formData.embroider,
        logo_price: formData.logo_price,
        patches_price: formData.patches_price,
        security_batches_price: formData.security_batches_price,
        embroider_price: formData.embroider_price,
      }));
    

      if (user && user.id) {
        data.user = user.id;
        try {
         

          const response = await checkIfProductExistsInCart(
            selectedProduct.id,
            user.id,
            data
          );

          

          if (response.exists === false) {
          
            if(selectedProduct.is_free_size){
              setSelectedSize("free_size")
            }
           
            const addResponse = await addToCart(data);
            
            localStorage.setItem("cartData", JSON.stringify(addResponse));
            
            setCartData(addResponse);
            
            if (addResponse.success) {
              notificationObject.success("Product added to cart successfully");
              navigate("/checkout");
            } else if (addResponse.error) {
              notificationObject.error("Failed to add product to cart");
            }

          } else {
         
            if(selectedProduct.is_free_size){
              setSelectedSize("free_size")
            }
          
            const updateResponse = await updateCart(data);
            
            localStorage.setItem(
              "cartData",
              JSON.stringify(updateResponse.cartData)
            );
            
            setCartData(updateResponse.cartData);
            
            if (updateResponse.success) {
              notificationObject.success("Cart updated successfully");
              navigate("/checkout");
            } else if (updateResponse.error) {
              notificationObject.error("Failed to update cart");
            }
          }
          
        } catch (error) {
          notificationObject.error("An error occurred while updating the cart");
        }

      } else {
       
        const productDetail = {
          sale_percentage: selectedProduct.sale_percentage,
          is_active:selectedProduct.is_active,
          product_id:selectedProduct.product_id,
          product: selectedProduct.id,
          XS: selectedSize === "XS" ? quantity : null,
          S: selectedSize === "S" ? quantity : null,
          M: selectedSize === "M" ? quantity : null,
          L: selectedSize === "L" ? quantity : null,
          XL: selectedSize === "XL" ? quantity : null,
          XXL: selectedSize === "XXL" ? quantity : null,
          XXXL: selectedSize === "XXXL" ? quantity : null,
       
          free_size: selectedSize === "free_size" ? quantity : null,
         
          user: user && user.id ? user.id : null,
          color: selectedProduct.color,
          sales_rate: selectedProduct.sales_rate,
          image1: selectedProduct.image1,
          name: selectedProduct.name,
     
          created_at: currentTimeAndDate,
          updated_at: currentTimeAndDate,
       
          xs_patches:
            selectedSize === "XS"
              ? patchSelection === "Yes"
                ? true
                : false
              : false,
          s_patches:
            selectedSize === "S"
              ? patchSelection === "Yes"
                ? true
                : false
              : false,
          m_patches:
            selectedSize === "M"
              ? patchSelection === "Yes"
                ? true
                : false
              : false,
          l_patches:
            selectedSize === "L"
              ? patchSelection === "Yes"
                ? true
                : false
              : false,
          xl_patches:
            selectedSize === "XL"
              ? patchSelection === "Yes"
                ? true
                : false
              : false,
          xxl_patches:
            selectedSize === "XXL"
              ? patchSelection === "Yes"
                ? true
                : false
              : false,
          xxxl_patches:
            selectedSize === "XXXL"
              ? patchSelection === "Yes"
                ? true
                : false
              : false,

          xs_embroider:
            selectedSize === "XS"
              ? embroiderSelection === "Yes"
                ? true
                : false
              : false,
          s_embroider:
            selectedSize === "S"
              ? embroiderSelection === "Yes"
                ? true
                : false
              : false,
          m_embroider:
            selectedSize === "M"
              ? embroiderSelection === "Yes"
                ? true
                : false
              : false,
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
              : false,
          xxl_embroider:
            selectedSize === "XXL"
              ? embroiderSelection === "Yes"
                ? true
                : false
              : false,
          xxxl_embroider:
            selectedSize === "XXXL"
              ? embroiderSelection === "Yes"
                ? true
                : false
              : false,
   

          after_customization_product_price: formData.after_customization_product_price,
          customization_comment: formData.customization_comment,
          logo: formData.logo,
          patches: formData.patches,
          security_batches: formData.security_batches,
          embroider: formData.embroider,
          logo_price: formData.logo_price,
          patches_price: formData.patches_price,
          security_batches_price: formData.security_batches_price,
          embroider_price: formData.embroider_price,
          size: selectedSize,
          quantity: quantity,
        };
        const cartData = localStorage.getItem("cartData")
          ? JSON.parse(localStorage.getItem("cartData"))
          : [];


        const updateCartData = (cartData, productDetail) => {
          let doesItemExist = false;
          var updatedCartData = cartData.map((cartItem) => {
          
            if (
              cartItem.product === productDetail.product &&
              cartItem.size === productDetail.size &&
              cartItem.logo === productDetail.logo &&
              cartItem.patches === productDetail.patches &&
              cartItem.security_batches === productDetail.security_batches &&
              cartItem.embroider === productDetail.embroider&&
              cartItem.color === productDetail.color

            ) {
              doesItemExist=true;
              return {
                ...cartItem,
                logo: productDetail.logo,
                patches: productDetail.patches,
                security_batches: productDetail.security_batches,
                embroider: productDetail.embroider,
                size: productDetail.size,
                quantity: cartItem.quantity+productDetail.quantity,
                logo_price: productDetail.logo_price,
                patches_price: productDetail.patches_price,
                security_batches_price: productDetail.security_batches_price,
                embroider_price: productDetail.embroider_price,
                after_customization_product_price: parseFloat(cartItem.after_customization_product_price),
                customization_comment: productDetail.customization_comment,
              };
            }
            return cartItem

            
          });
          
          
          if (!doesItemExist) {
            return [...cartData, productDetail];
          }
          return updatedCartData;
        };

        const updatedCartData = updateCartData(cartData, productDetail);
        localStorage.setItem("cartData", JSON.stringify(updatedCartData));
        setCartData(updatedCartData);
        refreshCartData();
        notificationObject.success("Product added to cart successfully");
      }
     
      if(!selectedProduct.is_free_size){
      setSelectedSize("")
      }
      setFormData((prev) => ({
        ...prev,
        logo: false,
        patches: false,
        security_batches : false,
        embroider : false,
        logo_price: "",
        patches_price: "",
        security_batches_price: "",
        embroider_price: "",
        after_customization_product_price: "",
        customization_comment: "",
      }));
      /**Code added by Unnati on 12-01-2025
       * Reason-To clear message and close popup
       */
      setShowProductModal(false)
      setNotAvaible("")
      /**End of code addition by Unnati on 12-01-2025
       * Reason-To clear message and close popup
       */
    }
    setPatchSelection("");
    setEmbroiderSelection("");
    setQuantity(1);
    if(!selectedProduct.is_free_size){
      setSelectedSize("")
    }
    setAvailabilityMessage("");
    setQuantityMessage("");
    


  };
  /**End of code addition on 06-01-2025
   * Reason-To have add to cart
   */
  /**code addition on 06-01-2025
   * Reason-To have handle submit
   */
  const handleSubmit = (e) => {
    e.preventDefault();
    addToCartDetails(e);  
  };
    /**End of code addition on 06-01-2025
   * Reason-To have handle submit
   */
    /**code addition on 06-01-2025
   * Reason-To set free size
   */
    useEffect(() => {
      if (selectedItem && selectedProduct?.is_free_size) {
        setSelectedSize("free_size");
        handleSelectChange("free_size");
      }
    }, [selectedProduct?.is_free_size,selectedItem]);
       /**End of code addition on 06-01-2025
   * Reason-To set free size
   */
  return (
    <div className={`${homeStyle.pageFrame}`}>
      {/* Added by - Ashlekh on 19-12-2024
      Reason - To add loader */}
      {isLoading ? (
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            minHeight: "30vh",
          }}
        >
          <img style={{ height: "30vh" }} src="adyant_loader.gif" />
        </div>
      ) : (
        <div>
          {/* End of code - Ashlekh on 19-12-2024
        Reason - To add loader */}
          {/**Code added by Unnati on 05-08-2024
           *Reason-Added carousel in which banner is coming from backend */}
          <div className={`${homeStyle.banners}`}>
            <div className={`${homeStyle.detailBox}`}>
              <Carousel
                showThumbs={false}
                showStatus={false}
                // infiniteLoop={true}
                useKeyboardArrows={true}
                autoPlay={true}
                stopOnHover={true}
                swipeable={true}
                dynamicHeight={true}
                emulateTouch={true}
                /**Code added by Unnati on 05-09-2024
                 *Reason-To show bubbles and arrow */
                showIndicators={true}
                showArrows={true}
                /**End of code addition by Unnati on 05-09-2024
                 *Reason-To show bubbles and arrow */
              >
                {/*Code added by Unnati on 05-08-2024
                 *Reason-To map banner in home page */}
                {/**Code modified by Unnati on 06-10-2024
                 *Reason-To check banner option and map medium banner */}
                {homePage.banner &&
                  homePage.banner
                    .filter((item) => item.banner_options === "Medium")
                    .map((item) => (
                      /** Code modified by Unnati on 05-10-2024
                       * Reason-To add link to saleproducts page */
                      <Link to="/saleproducts" state={item.id} key={item.id}>
                        <div className={`${homeStyle.banner}`}>
                          <img
                            src={`${config.baseURL}${item.banner_image}`}
                            alt={`Banner ${item.id}`}
                            className={`${homeStyle.bannerImage}`}
                          />
                        </div>
                        {/** End of code modification by Unnati on 05-10-2024
                         * Reason-To add link to saleproducts page */}
                      </Link>
                    ))}
                {/**End of code modification by Unnati on 06-10-2024
                 *Reason-To check banner option and map medium banner */}
                {/*End of code addition by Unnati on 05-08-2024
                 *Reason-To map banner in home page */}
              </Carousel>
              {/**End of code addition by Unnati on 05-08-2024
               *Reason-Added carousel in which banner is coming from backend */}
            </div>
            {/**Code commented by Unnati on 06-10-2024
             *Reason-Added banner */}
            {/* <div className={`${homeStyle.FourBanners}`}>
          <div className={`${homeStyle.bannerContainer}`}>
            <div>
              <img
                src="/bannerHomePage1.PNG"
                alt="ban1"
                className={`${homeStyle.bannerImage}`}
              />
            </div>
            <div>
              <img
                src="/sweaterBanner.PNG"
                alt="ban1"
                className={`${homeStyle.bannerImage}`}
              />
            </div>
          </div>
          <div className={`${homeStyle.bannerContainer}`}>
            <div>
              <img
                src="/homeSale.PNG"
                alt="ban1"
                className={`${homeStyle.bannerImage}`}
              />
            </div>
            <div>
              <img
                src="/kitchenDecor.PNG"
                alt="ban1"
                className={`${homeStyle.bannerImage}`}
              />
            </div>
          </div>
        </div> */}
            {/**End of code comment by Unnati on 06-10-2024
             *Reason-Added banner */}
            {/**Code added by Unnati on 06-10-2024
             *Reason-Added small banner in home page */}
            {homePage.banner &&
              homePage.banner.some(
                (item) => item.banner_options === "Small"
              ) && (
                <div className={`${homeStyle.FourBanners}`}>
                  {homePage.banner
                    .filter((item) => item.banner_options === "Small")
                    .map((item) => (
                      <div
                        key={item.id}
                        className={`${homeStyle.bannerContainer}`}
                      >
                        <Link to="/saleproducts" state={item.id} key={item.id}>
                          <div>
                            <img
                              src={`${config.baseURL}${item.banner_image}`}
                              alt={`Banner ${item.id}`}
                              className={`${homeStyle.bannerImage}`}
                            />
                          </div>
                        </Link>
                      </div>
                    ))}
                </div>
              )}
            {/**End of code addition by Unnati on 06-10-2024
             *Reason-Added small banner in home page */}
          </div>
          {/**End of code additon by Unnati on 04-10-2024
           *Reason-Added banner  */}
          <div className={`${homeStyle.page}`}>
            <div className={`${homeStyle.coloredBackground}`}>
              {/**Code added by Unnati on 05-08-2024
               *Reason-Added bestseller and featured products */}
              {homePage.best_selling_products?.length > 0 ? (
                <div className={`${homeStyle.title}`}>
                  <h3 className={`${homeStyle.heading}`}>Bestsellers</h3>
                </div>
              ) : (
                " "
              )}
             {/**Code added by Unnati on 15-01-2024
             *Reason-Added bestseller banner */}
            {homePage.banner &&
              homePage.banner
                .filter((item) => item.banner_type === "Bestseller" && item.banner_options === "Large")
                .map((item) => (
                  <Link to="/saleproducts" state={item.id} key={item.id}>
                    <div
                      key={item.id}
                      className={`${homeStyle.featuredBanner}`}
                    >
                      <img
                        src={`${config.baseURL}${item.banner_image}`}
                        alt={`Banner ${item.id}`}
                        className={`${homeStyle.featuredBannerImage}`}
                      />
                    </div>
                  </Link>
                ))}
            {/**End of code addition by Unnati on 15-01-2024
             *Reason-Added bestseller banner*/}
              {/**Code added by Unnati on 13-01-2025
              *Reason-Added bestseller products for view more */}
             <div ref={bestsellertopRef}></div>
              {homePage.best_selling_products?.length > 4 && (
                <div className={`${homeStyle.viewMoreContainer}`}>
                  <div
                    className={`${homeStyle.viewMoreButton}`}
                    // onClick={() => setShowMoreBestseller(!showMoreBestseller)}
                    onClick={handleBestsellerProductsViewMoreClick}
                  >
                    {showMoreBestseller ? (
                      <>
                        <p className={homeStyle.icon}>View Less <FaChevronUp  /></p>
                      </>
                    ) : (
                      <>
                        <p className={homeStyle.icon}>View More <FaChevronDown  /></p>
                      </>
                    )}
                  </div>
                </div>
              )}
              {/*End of code addition by Unnati on 13-01-2025
              *Reason-Added bestseller products for view more */}
              <div className={`${homeStyle.gridContainer}`} ref={bestsellerproductsContainerRef}>
                {homePage.best_selling_products &&
                /**Code modified by Unnati on 13-01-2025
                *Reason-Added condition */
                  homePage.best_selling_products.slice(0, showMoreBestseller ? homePage.best_selling_products.length : 4).map((product) => (
                    /**End of code modification by Unnati on 13-01-2025
                *Reason-Added condition */
                    <div key={product.id} className={`${homeStyle.gridCard}`}>
                      {/* Code commented by - Ashlekh on 22-11-2024
                  Reason - To add wishlist icon in bottom of card (while clicking on wishlist icon user was navigating in product detail page) */}
                      {/* <Link
                    to={`/productdetail/${product.product_id}`}
                    className={`${homeStyle.productLink}`}
                  > */}

                      {/* End of code - Ashlekh on 22-11-2024
                    Reason - To add wishlist icon in bottom of card (while clicking on wishlist icon user was navigating in product detail page) */}
                      <div className={`${homeStyle.gridImageContainer}`}>
                        {/* Added by Jhamman on 10-10-2024
                       Reason - Added offer logo */}
                        <Link
                          to={`/productdetail/${product.product_id}`}
                          /**Code added by Unnati on 28-11-2024
                           *Reason-Send color through state */
                          state={product.color}
                          /**End of code addition by Unnati on 28-11-2024
                           *Reason-Send color through state */
                        >
                          <div
                            className={`${homeStyle.imageAndOfferLogoContainer}`}
                          >
                            {product.sale_percentage ? (
                              <div className={homeStyle.offerContainer}>
                                <p className={homeStyle.offerPercentage}>
                                  {product.sale_percentage}% off
                                </p>
                              </div>
                            ) : null}
                            {/* End of addition by Jhamman on 10-10-2024
                        Reason - Added offer logo */}
                            <img
                              src={`${config.baseURL}${product.image1}`}
                              alt={product.name}
                              className={`${homeStyle.gridImage}`}
                            />
                          </div>
                        </Link>
                        <button
                          className={`${homeStyle.addToCartButton}`}
                          /**Code added by Unnati on 06-01-2025
                          *Reason-Added on click functionaity */
                          onClick={() =>
                            handleProductModal(
                              product.product_id,
                              product.color
                            )
                          }
                          /**End of code addition by Unnati on 06-01-2025
                          *Reason-Added on click functionaity */
                        >
                          Add to Cart
                        </button>
                      </div>
                      {/**Code added by Unnati on 06-01-2025
                      *Reason-Added product modal */}
                      {showProductModal &&
                        selectedItem == product.product_id && (
                          <div
                            className={`${homeStyle.productModalOverlay}`}
                            onClick={closeModal}
                          >
                            <div
                              className={`${homeStyle.productModalContent}`}
                              onClick={(e) => e.stopPropagation()}
                            >
                              <button
                                className={`${homeStyle.closeButton}`}
                                onClick={closeModal}
                              >
                              <IoCloseSharp />
                              </button>
                              {/**Code added by Unnati on 23-01-2025
                                *Reason-Added classname */}
                               {/* {selectedProduct?.name} */}
                               <div className={homeStyle.name}> {selectedProduct?.name}</div>
                                {/**End of code addition by Unnati on 23-01-2025
                                *Reason-Added classname */}
                              <div className={homeStyle.saleRate}>
                                {selectedProduct?.sale_percentage ? (
                                  <div className={homeStyle.productPrice}>
                                    $
                                    {calculateDiscountFromProduct(
                                      selectedProduct?.sales_rate,
                                      selectedProduct?.sale_percentage
                                    )}
                                  </div>
                                ) : (
                                  <div className={homeStyle.productPrice}>
                                    ${selectedProduct?.sales_rate}
                                  </div>
                                )}
                                {selectedProduct?.sale_percentage ? (
                                  <div className={`${homeStyle.cardPrice}`}>
                                    <p
                                      className={homeStyle.mrpPriceText}
                                      style={{
                                        textDecoration: "line-through",
                                        textDecorationColor: "#000",
                                        color: "red",
                                      }}
                                    >
                                      ${selectedProduct?.sales_rate}
                                    </p>
                                  </div>
                                ) : null}
                              </div>
                              {/* Added by jhamman on 14-10-2024
                                            Reason - Added offer percentage*/}
                              {selectedProduct?.sale_percentage ? (
                                <div
                                  className={homeStyle.productOfferContainer}
                                >
                                  <p
                                    className={homeStyle.productOfferPercentage}
                                  >
                                    {selectedProduct?.sale_percentage}% off
                                  </p>
                                </div>
                              ) : null}
                              <div className={homeStyle.productColors}>
                                {/**Code added by Unnati on 20-12-2024
                                 *Reason-To map product to according to its color*/}
                                {uniqueColors.map((color) => (
                                  <div
                                    key={color}
                                    className={`${homeStyle.colorOption} ${
                                      selectedColor === color
                                        ? homeStyle.activeColorOption
                                        : ""
                                    }`}
                                    style={{ backgroundColor: color }}
                                    onClick={() => handleColorSelect(color)}
                                  ></div>
                                ))}
                                {/**End of code addition by Unnati on 20-12-2024
                                 *Reason-To map product to according to its color*/}
                              </div>
                              {!selectedProduct?.is_free_size?
                                                        <div className={homeStyle.sizeMessage}>
                                                          <label htmlFor="sizeBoxes">Size</label>
                              
                                                          <p className={homeStyle.availabilityMessage}>
                                                            {availabilityMessage}
                                                          </p>
                                                        </div>:null}
                              {/**Code added by Unnati on 02-01-2025
                               *Reason-Added condition for free size*/}
                              {!selectedProduct?.is_free_size && (
                                <div className={homeStyle.sizeBoxes}>
                                  {[
                                    "XS",
                                    "S",
                                    "M",
                                    "L",
                                    "XL",
                                    "XXL",
                                    "XXXL",
                                  ].map((size) => (
                                    <div
                                      key={size}
                                      className={`${homeStyle.sizeBox} ${
                                        selectedSize === size
                                          ? homeStyle.selectedSizeBox
                                          : ""
                                      } ${
                                        !isSizeAvailable(size)
                                          ? homeStyle.unavailableSizeBox
                                          : ""
                                      }`}
                                      onClick={() =>
                                        isSizeAvailable(size) &&
                                        handleSelectChange(size)
                                      }
                                    >
                                      {size}
                                    </div>
                                  ))}
                                </div>
                              )}                       
                              {/**End of code addition by Unnati on 02-01-2025
                               *Reason-Added condition for free size*/}
                              {/* {selectedProduct?.show_patches_and_embroider_on_UI
                              // Added by - Ashlekh on 16-01-2025
                              // Reason - To check condition for logo patches security embroider
                                && (selectedProduct?.logo_price || selectedProduct?.patches_price || selectedProduct?.security_batches_price || selectedProduct?.embroider_price)
                                // End of code - Ashlekh on 16-01-2025
                                // Reason - To check condition for logo patches security embroider
                              ? (
                                <h5
                                  className={`${homeStyle.popupContent}`}
                                >
                                  Customization Options
                                </h5>
                              ) : null} */}
                              {/* <div className={homeStyle.checkboxGroup}> */}
                                {/* Added by - Ashlekh on 16-01-2025
                                Reason - To check condition for logo */}
                                {/* {selectedProduct?.logo_price  */}
                                {/* {selectedProduct?.show_patches_and_embroider_on_UI
                                && (selectedProduct.logo_price) */}
                             
                                {/* ? (
                                  <label className={homeStyle.reason}>
                                    <input
                                      type="checkbox"
                                      name="logo"
                                      checked={formData.logo}
                                      onChange={handleChange}
                                    />{" "}
                                    Logo + ${selectedProduct?.logo_price}
                                  </label>
                                ) : null} */}
                                {/* Added by - Ashlekh on 16-01-2025
                                Reason - To check condition for patches */}
                                {/* {selectedProduct?.patches_price  */}
                                {/* {selectedProduct?.show_patches_and_embroider_on_UI
                                && (selectedProduct.patches_price) */}
                               
                                {/* ? (
                                  <label className={homeStyle.reason}>
                                    <input
                                      type="checkbox"
                                      name="patches"
                                      checked={formData.patches}
                                      onChange={handleChange}
                                    />{" "}
                                    Patches / Batches + $
                                    {selectedProduct?.patches_price}
                                  </label>
                                ) : null} */}
                                {/* Added by - Ashlekh on 16-01-2025
                                Reason - To check condition for security batches */}
                                {/* {selectedProduct?.security_batches_price  */}
                                {/* {selectedProduct?.show_patches_and_embroider_on_UI
                                && (selectedProduct.security_batches_price) */}
                          
                                {/* ? (
                                  <label className={homeStyle.reason}>
                                    <input
                                      type="checkbox"
                                      name="security_batches"
                                      checked={formData.security_batches}
                                      onChange={handleChange}
                                    />{" "}
                                    Security id + $
                                    {selectedProduct?.security_batches_price}
                                  </label>
                                ) : null} */}
                                {/* Code changed by - Ashlekh on 16-01-2025
                                Reason - To check condition for embroider */}
                                {/* {selectedProduct?.embroider_price  */}
                                {/* {selectedProduct?.show_patches_and_embroider_on_UI
                                && (selectedProduct.embroider_price) */}
                          
                                {/* ? (
                                  <label className={homeStyle.reason}>
                                    <input
                                      type="checkbox"
                                      name="embroider"
                                      checked={formData.embroider}
                                      onChange={handleChange}
                                    />{" "}
                                    Embroider + $
                                    {selectedProduct?.embroider_price}
                                  </label>
                                ) : null}
                              </div> */}
                              {validationMessage && (
                                <div
                                  style={{
                                    color: "red",
                                    marginBottom: "10px",
                                  }}
                                >
                                  {validationMessage}
                                </div>
                              )}
                              {/* {selectedProduct?.show_patches_and_embroider_on_UI 
                              // Added by - Ashlekh on 16-01-2025
                              // Reason - To check condition for logo patches security embroider
                              && (selectedProduct?.logo_price || selectedProduct?.patches_price || selectedProduct?.security_batches_price || selectedProduct?.embroider_price)
                              // End of code - Ashlekh on 16-01-2025
                              // Reason - To check condition for logo patches security embroider
                              ? (
                                <div className={homeStyle.commentBox}>
                                  <textarea
                                    name="customization_comment"
                                    placeholder="Comment"
                                    className={homeStyle.commentInput}
                                    value={formData.customization_comment}
                                    onChange={handleChange}
                                  />
                                </div>
                              ) : null} */}
                             { /**Code added by Unnati on 12-01-2025
                                * Reason-To clear message and close popup
                                */}
                              <p className={homeStyle.availabilityMessage}>{notAvaible}</p>
                              { /**End of cdoe addition by Unnati on 12-01-2025
                                * Reason-To clear message and close popup
                                */}
                              <div
                                style={{
                                  display: "flex",
                                  justifyContent: "center",
                                }}
                              ></div>
                              <div className={homeStyle.quantityContainer}>
                                {/* Addition by Om Shrivastava on 18-12-2024
                                          Reason : Add div section  */}
                                <div
                                  style={{
                                    display: "flex",
                                    gap: "8px",
                                    alignItems: "center",
                                  }}
                                >
                                  <div className={homeStyle.quantity}>
                                    <label>Qty</label>
                                  </div>
                                  <div
                                    className={homeStyle.quantityInput}
                                    onClick={QuantityMessage}
                                  >
                                    <p
                                      className={homeStyle.quantityButton}
                                      onClick={handleDecrement}
                                    >
                                      -
                                    </p>
                                    <input
                                      type="number"
                                      inputMode="numeric"
                                      className={homeStyle.quantityNumber}
                                      value={quantity}
                                      onChange={handleQuantityChange}
                                      onPaste={(e) => e.preventDefault()}
                                      onCopy={(e) => e.preventDefault()}
                                      // Added by - Ashlekh on 27-11-2024
                                      // Reason - To prevent '-'/'e'/'+' from quantity
                                      onKeyDown={(e) => {
                                        if (
                                          e.key == "+" ||
                                          e.key == "e" ||
                                          e.key == "-"
                                        ) {
                                          e.preventDefault();
                                        }
                                      }}
                                      // End of code - Ashlekh on 27-11-2024
                                      // Reason - To prevent '-'/'e'/'+' from quantity
                                    />
                                    <p
                                      className={homeStyle.quantityButton}
                                      onClick={handleIncrement}
                                    >
                                      +
                                    </p>
                                  </div>
                                  {/* End of addition by Om Shrivastava on 18-12-2024
                                               Reason : Add div section  */}
                                </div>
                                {/* Addition  by Om Shrivastava on 18-12-2024
                                            Reason : Add add to cart section and wishlist in phone view  */}        
                                <div className={homeStyle.addToCartPhoneView}>
                                  <button
                                    // Code changed by - Ashlekh on 18-01-2025
                                    // Reason - To add multiple class name
                                    // className={homeStyle.addToCartButton}
                                    className={`${homeStyle.addToCartButton} ${homeStyle.addToCartButtonPopup}`}
                                    // End of code - Ashlekh on 18-01-2025
                                    // Reason - To add multiple class name
                                    onClick={handleSubmit}
                                  >
                                    Add to Cart
                                  </button>
                                </div>
                                 <p className={homeStyle.availabilityMessage}>
                                                {quantityMessage}
                                              </p>
                              </div>
                            </div>
                          </div>
                        )}
                         {/**End of code adddition by Unnati on 06-01-2025
                      *Reason-Added product modal */}

                      <div className={`${homeStyle.gridContent}`}>
                        {/* Added by - Ashlekh on 22-11-2024
                      Reason - To add wishlist icon in bottom of card (while clicking on wishlist icon user was navigating in product detail page) */}
                        <Link to={`/productdetail/${product.product_id}`}>
                          {/* End of code - Ashlekh on 22-11-2024
                        Reason - To add wishlist icon in bottom of card (while clicking on wishlist icon user was navigating in product detail page) */}
                          {/**Code modified by Unnati on 27-11-2024
                           *Reason-Modified h3 to div tag */}
                          <div className={`${homeStyle.brandName}`}>
                            {/* <h3 className={`${homeStyle.brandName}`}> */}
                            {/**Code added by Unnati on 20-09-2024
                             *Reason-Added restrcition for long nam and description */}
                            {product.name.length > 50
                              ? `${product.name.substring(0, 50)}...`
                              : product.name}
                            {/* </h3> */}
                          </div>
                          {/*End of code modification by Unnati on 27-11-2024
                           *Reason-Modified h3 to div tag */}
                        </Link>
                        {/**Code added by Unnati on 27-11-2024
                         *Reason-To have rating */}
                        <div className={`${homeStyle.rating}`}>
                          {product.rating > 0 && (
                            <Rating value={product.rating} />
                          )}
                        </div>
                        {/**End of code addition by Unnati on 27-11-2024
                         *Reason-To have rating */}
                        {/* Added by - Ashlekh on 22-11-2024
                      Reason - To add wishlist icon in bottom of card (while clicking on wishlist icon user was navigating in product detail page) */}
                        {/* <Link
                        to={`/productdetail/${product.product_id}`}
                      > */}
                        {/* End of code - Ashlekh on 22-11-2024
                        Reason - To add wishlist icon in bottom of card (while clicking on wishlist icon user was navigating in product detail page) */}
                        {/**Code commented by Unnati on 27-11-2024
                         *Reason-Description is not required*/}
                        {/* <h2 className={`${homeStyle.cardTitle}`}>
                          {product.description.length > 50
                            ? `${product.description.substring(0, 50)}...`
                            : product.description}
                        </h2> */}
                        {/**End of code addition by Unnati on 27-11-2024
                         *Reason-Description is not required*/}
                        {/* </Link> */}
                        {/**End of code addition by Unnati on 20-09-2024
                         *Reason-Added restrcition for long nam and description */}

                        {/* Modified by Jhamman on 05-10-2024
                              Reason- calculate sale price */}
                        {/* Added by - Ashlekh on 22-11-2024
                      Reason - To add wishlist icon in bottom of card (while clicking on wishlist icon user was navigating in product detail page) */}
                        <Link to={`/productdetail/${product.product_id}`}>
                          {/* End of code - Ashlekh on 22-11-2024
                        Reason - To add wishlist icon in bottom of card (while clicking on wishlist icon user was navigating in product detail page) */}
                          <div className={homeStyle.priceContainer}>
                            {product.sale_percentage ? (
                              <div className={homeStyle.cardPrice}>
                                <p className={homeStyle.discountedPriceText}>
                                  ₹
                                  {calculateDiscountFromProduct(
                                    product.sales_rate,
                                    product.sale_percentage
                                  )}
                                </p>
                              </div>
                            ) : null}

                            <div className={`${homeStyle.cardPrice}`}>
                              {/* Commented by jhamman on 07-10-2024
                                  Reason - Go through many websites there are not mentioned MRP*/}
                              {/* <p className={homeStyle.mrpPriceText}>M.R.P:</p> */}
                              {/* End of commentation by jhamman on 07-10-2024
                                  Reason - Go through many websites there are not mentioned MRP*/}
                              <p
                                className={homeStyle.mrpPriceText}
                                style={
                                  product.sale_percentage
                                    ? {
                                        textDecoration: "line-through",
                                        /**Code modified by Unnati on 27-11-2024
                                         *Reason-Changed color */
                                        textDecorationColor: "#888888",
                                        color: "#888888",
                                        /**End of code modification by Unnati on 27-11-2024
                                         *Reason-Changed color */
                                      }
                                    : /**Code modified by Unnati on 27-11-2024
                                       *Reason-Changed color */
                                      { color: "red" }
                                  /**End of code modification by Unnati on 27-11-2024
                                   *Reason-Changed color */
                                }
                              >
                                ₹{product.sales_rate}
                              </p>
                            </div>
                          </div>
                        </Link>

                        {/**Code added by Unnati on 17-10-2024
                         *Reason-Added star rating*/}
                        <div className={homeStyle.productDetailContainer}>
                          {/* Added by - Ashlekh on 22-11-2024
                        Reason - To display wishlist icon */}
                          {/* Added by - Ashlekh on 25-11-2024
                        Reason - To display wishlist icon only for login user */}
                          {user.id != undefined && (
                            // End of code - Ashlekh on 25-11-2024
                            // Reason - To display wishlist icon only for login user
                            <div
                              className={`${homeStyle.wishListIconContainer}`}
                            >
                              {wishlistStatus[
                                `${product.product_id}-${product.color}`
                              ] ? (
                                <MdFavorite
                                  onClick={() =>
                                    handleToggleWishList(user, product)
                                  }
                                  className={`${homeStyle.wishListIcon1}`}
                                />
                              ) : (
                                <MdFavoriteBorder
                                  onClick={() =>
                                    handleToggleWishList(user, product)
                                  }
                                  className={`${homeStyle.wishListIcon2}`}
                                />
                              )}
                            </div>
                          )}

                          {/* End of code - Ashlekh on 22-11-2024
                        Reason - To add wishlist icon */}

                          {/**Code commented by Unnati on 18-10-2024
                           *Reason-Commented star component*/}
                          {/* <ReactStars
                                    className={CategoryStyle.star}
                                    count={5}
                                    value={product.rating}
                                    size={12}
                                    color2={"#ffd700"}
                                    edit={false}
                                  /> */}
                          {/**End of code comment by Unnati on 18-10-2024
                           *Reason-Commented star component*/}
                          {/**Code added by Unnati on 18-10-2024
                           *Reason-Calling component*/}
                          {/* <div>
                            {product.rating > 0 && (
                            <Rating value={product.rating} />
                          )}
                          </div> */}
                          {/**End of code addition by Unnati on 18-10-2024
                           *Reason-Calling component*/}
                        </div>
                        {/**End of code addition by Unnati on 17-10-2024
                         *Reason-Added star rating*/}
                        {/* End of modification by Jhamman on 05-10-2024
                              Reason- calculate sale price */}
                      </div>
                      {/* </Link> */}
                      {/* Added by - Ashlekh on 20-11-2024
                    Reason - To display wishlist icon */}
                      {/* <div className={`${homeStyle.wishListIconContainer}`}>
                    {wishlistStatus[`${product.product_id}-${product.color}`] ? (
                      <MdFavorite
                        onClick={() => handleToggleWishList(user, product)}
                        className={`${homeStyle.wishListIcon1}`}
                      />
                    ) : (
                      <MdFavoriteBorder
                        onClick={() => handleToggleWishList(user, product)}
                        className={`${homeStyle.wishListIcon2}`}
                      />
                    )}
                  </div> */}
                      {/* End of code - Ashlekh on 20-11-2024
                    Reason - To display wishlist icon */}
                    </div>
                  ))}
              </div>
            </div>

          </div>
          
          
          <div className={`${homeStyle.featuredContainer}`}>
            {/**Code added by Unnati on 22-11-2024
             *Reason-Added condition for featured product banner */}
            {(homePage?.banner?.some(
              (banner) => banner.banner_options === "Large"
            ) ||
              homePage?.featured_products?.length > 0) && (
              /**End of code addition by Unnati on 22-11-2024
               *Reason-Added condition for featured product banner */
              <div className={`${homeStyle.title}`}>
                <h3 className={`${homeStyle.heading}`}>Featured Products</h3>
              </div>
            )}

            {/**Code added by Unnati on 04-10-2024
             *Reason-Added featured banner */}
            {homePage.banner &&
              homePage.banner
                .filter((item) => item.banner_type === "Featured" && item.banner_options === "Large")
                .map((item) => (
                  <Link to="/saleproducts" state={item.id} key={item.id}>
                    <div
                      key={item.id}
                      className={`${homeStyle.featuredBanner}`}
                    >
                      <img
                        src={`${config.baseURL}${item.banner_image}`}
                        alt={`Banner ${item.id}`}
                        className={`${homeStyle.featuredBannerImage}`}
                      />
                    </div>
                  </Link>
                ))}
            {/**End of code addition by Unnati on 04-10-2024
             *Reason-Added featured banner */}
             {/**Code added by Unnati on 13-01-2025
              *Reason-Added bestseller products for view more */}
             <div ref={featuredtopRef}></div>
             {homePage.featured_products?.length > 4 && (
                <div className={`${homeStyle.viewMoreContainer}`}>
                  <div
                    className={`${homeStyle.viewMoreButton}`}
                    // onClick={() => setShowMoreFeatured(!showMoreFeatured)}
                    onClick={handleFeaturedProductsViewMoreClick}
                  >
                    {showMoreFeatured ? (
                      <>
                        <p className={homeStyle.icon}>View Less <FaChevronUp  /></p>
                      </>
                    ) : (
                      <>
                        <p className={homeStyle.icon}>View More <FaChevronDown  /></p>
                      </>
                    )}
                  </div>
                </div>
              )}
              {/**End of code addition by Unnati on 13-01-2025
              *Reason-Added bestseller products for view more */}
            <div className={`${homeStyle.gridContainer}`} ref={featuredproductsContainerRef}>
              {homePage.featured_products &&
              /**Code added by Unnati on 13-01-2025
              *Reason-Added condition */
                homePage.featured_products.slice(0, showMoreFeatured ? homePage.featured_products.length : 4).map((product) => (
                  /*End of code addition by Unnati on 13-01-2025
              *Reason-Added condition */
                  <div key={product.id} className={`${homeStyle.gridCard}`}>
                    {/* Code changed by - Ashlekh on 22-11-2024
                Reason - To add wishlist icon in bottom of card (while clicking on wishlist icon user was navigating in product detail page) */}
                    {/* <Link
                  to={`/productdetail/${product.product_id}`}
                  className={`${homeStyle.productLink}`}
                > */}
                  
                      {/* End of code - Ashlekh on 22-11-2024
                  Reason - To add wishlist icon in bottom of card (while clicking on wishlist icon user was navigating in product detail page) */}
                      <div className={`${homeStyle.gridImageContainer}`}>
                        {/* Added by Jhamman on 10-10-2024
                    Reason - Added offer logo */}
                    <Link
                      to={`/productdetail/${product.product_id}`}
                      /**Code added by Unnati on 01-12-2024
                       *Reason-Send color through state */
                      state={product.color}
                      /**End of code addition by Unnati on 01-12-2024
                       *Reason-Send color through state */
                    >
                        <div
                          className={`${homeStyle.imageAndOfferLogoContainer}`}
                        >
                          {product.sale_percentage ? (
                            <div className={homeStyle.offerContainer}>
                              <p className={homeStyle.offerPercentage}>
                                {product.sale_percentage}% off
                              </p>
                            </div>
                          ) : null}
                        </div>
                        {/* End of addition by Jhamman on 10-10-2024
                    Reason - Added offer logo */}
                        <img
                          src={`${config.baseURL}${product.image1}`}
                          alt={product.name}
                          className={`${homeStyle.gridImage}`}
                        />
                        </Link>
                        <button className={`${homeStyle.addToCartButton}`}
                        /**Code added by Unnati on 06-01-2025
                          *Reason-Added on click functionaity */
                        onClick={() =>
                            handleProductModal(
                              product.product_id,
                              product.color
                            )
                          }
                          /**End of code addition by Unnati on 06-01-2025
                          *Reason-Added on click functionaity */>
                          Add to Cart
                        </button>
                      </div>
                    
                    <div className={`${homeStyle.gridContent}`}>
                      {/* Added by - Ashlekh on 22-11-2024
                    Reason - To add wishlist icon in bottom of card (while clicking on wishlist icon user was navigating in product detail page) */}
                      <Link to={`/productdetail/${product.product_id}`}>
                        {/* End of code - Ashlekh on 22-11-2024
                      Reason - To add wishlist icon in bottom of card (while clicking on wishlist icon user was navigating in product detail page) */}
                        {/**Code modified by Unnati on 27-11-2024
                         *Reason-Modified h3 to div tag */}
                        <div className={`${homeStyle.brandName}`}>
                          {/* <h3 className={`${homeStyle.brandName}`}> */}
                          {/**Code added by Unnati on 20-09-2024
                           *Reason-Added restrcition for long nam and description*/}
                          {product.name.length > 50
                            ? `${product.name.substring(0, 50)}...`
                            : product.name}
                          {/* </h3> */}
                        </div>
                        {/**End of code modification by Unnati on 27-11-2024
                         *Reason-Modified h3 to div tag */}
                      </Link>
                      {/**Code added by Unnati on 27-11-2024
                       *Reason-To have rating */}
                      <div className={`${homeStyle.rating}`}>
                        {product.rating > 0 && (
                          <Rating value={product.rating} />
                        )}
                      </div>
                      {/**End of code addition by Unnati on 27-11-2024
                       *Reason-To have rating */}
                      {/* Added by - Ashlekh on 22-11-2024
                    Reason - To add wishlist icon in bottom of card (while clicking on wishlist icon user was navigating in product detail page) */}
                      {/* <Link
                      to={`/productdetail/${product.product_id}`}
                    > */}
                      {/* End of code - Ashlekh on 22-11-2024
                      Reason - To add wishlist icon in bottom of card (while clicking on wishlist icon user was navigating in product detail page) */}
                      {/**Code commented by Unnati on 27-11-2024
                       *Reason-Description is not required*/}
                      {/* <h2 className={`${homeStyle.cardTitle}`}>
                        {product.description.length > 50
                          ? `${product.description.substring(0, 50)}...`
                          : product.description} */}
                      {/**End of code addition by Unnati on 20-09-2024
                       *Reason-Added restrcition for long nam and description */}
                      {/* </h2> */}
                      {/**End of code addition by Unnati on 27-11-2024
                       *Reason-Description is not required*/}
                      {/* </Link> */}

                      {/* Modified by Jhamman on 11-10-2024
                              Reason- calculate sale price */}
                      {/* <p className={`${homeStyle.cardPrice}`}>
                      ${product.sales_rate}
                    </p> */}
                      {/* Added by - Ashlekh on 22-11-2024
                    Reason - To add wishlist icon in bottom of card (while clicking on wishlist icon user was navigating in product detail page) */}
                      <Link to={`/productdetail/${product.product_id}`}>
                        {/* End of code - Ashlekh on 22-11-2024
                      Reason - To add wishlist icon in bottom of card (while clicking on wishlist icon user was navigating in product detail page) */}
                        <div className={homeStyle.priceContainer}>
                          {product.sale_percentage ? (
                            <div className={homeStyle.cardPrice}>
                              <p className={homeStyle.discountedPriceText}>
                                ₹
                                {calculateDiscountFromProduct(
                                  product.sales_rate,
                                  product.sale_percentage
                                )}
                              </p>
                            </div>
                          ) : null}

                          <div className={`${homeStyle.cardPrice}`}>
                            <p
                              className={homeStyle.mrpPriceText}
                              style={
                                product.sale_percentage
                                  ? {
                                      textDecoration: "line-through",
                                      /**Code modified by Unnati on 27-11-2024
                                       *Reason-Changed color */
                                      textDecorationColor: "#888888",
                                      color: "#888888",
                                      /**End of code modification by Unnati on 27-11-2024
                                       *Reason-Changed color */
                                    }
                                  : /**Code modified by Unnati on 27-11-2024
                                     *Reason-Changed color */
                                    { color: "red" }
                                /**End of code modification by Unnati on 27-11-2024
                                 *Reason-Changed color */
                              }
                            >
                              ₹{product.sales_rate}
                            </p>
                          </div>
                        </div>
                      </Link>
                      {/**Code added by Unnati on 17-10-2024
                       *Reason-Added star rating*/}
                      <div className={homeStyle.productDetailContainer}>
                        {/* Added by - Ashlekh on 22-11-2024
                      Reason - To display wishlist icon */}
                        {/* Added by - Ashlekh on 25-11-2024
                        Reason - To display wishlist icon only for login user */}
                        {user.id != undefined && (
                          // End of code - Ashlekh on 25-11-2024
                          // Reason - To display wishlist icon only for login user
                          <div className={`${homeStyle.wishListIconContainer}`}>
                            {wishlistStatus[
                              `${product.product_id}-${product.color}`
                            ] ? (
                              <MdFavorite
                                onClick={() =>
                                  handleToggleWishList(user, product)
                                }
                                className={`${homeStyle.wishListIcon1}`}
                              />
                            ) : (
                              <MdFavoriteBorder
                                onClick={() =>
                                  handleToggleWishList(user, product)
                                }
                                className={`${homeStyle.wishListIcon2}`}
                              />
                            )}
                          </div>
                        )}
                        {/* End of code - Ashlekh on 22-11-2024
                      Reason - To display wishlist icon */}
                        <dic>
                          {/**Code commented by Unnati on 18-10-2024
                           *Reason-Commented star component*/}
                          {/* <ReactStars
                                    className={CategoryStyle.star}
                                    count={5}
                                    value={product.rating}
                                    size={12}
                                    color2={"#ffd700"}
                                    edit={false}
                                  /> */}
                          {/**End of code comment by Unnati on 18-10-2024
                           *Reason-Commented star component*/}
                          {/**Code added by Unnati on 18-10-2024
                           *Reason-Calling component*/}
                          {/* {product.rating > 0 && (
                          <Rating value={product.rating} />
                        )} */}
                          {/**End of code addition by Unnati on 18-10-2024
                           *Reason-Calling component*/}
                        </dic>
                      </div>
                      {/**End of code addition by Unnati on 17-10-2024
                       *Reason-Added star rating*/}
                      {/* End of modification by Jhamman on 11-10-2024
                              Reason- calculate sale price */}
                    </div>
                    {/* </Link> */}
                    {/* Added by - Ashlekh on 20-11-2024
                    Reason - To display wishlist icon */}
                    {/* <div className={`${homeStyle.wishListIconContainer}`}>
                    {wishlistStatus[`${product.product_id}-${product.color}`] ? (
                      <MdFavorite
                        onClick={() => handleToggleWishList(user, product)}
                        className={`${homeStyle.wishListIcon1}`}
                      />
                    ) : (
                      <MdFavoriteBorder
                        onClick={() => handleToggleWishList(user, product)}
                        className={`${homeStyle.wishListIcon2}`}
                      />
                    )}
                  </div> */}
                    {/* End of code - Ashlekh on 20-11-2024
                    Reason - To display wishlist icon */}
                  </div>
                ))}
            </div>
          </div>
          {/**End of code addition by Unnati on 05-08-2024
           *Reason-Added bestseller and featured products */}
        </div>
      )}
    </div>
  );
};

export default Home;
/**
 * End of code addition by - Ashish Dewangan on 23-05-2024
 * Reason - Created home page
 */
