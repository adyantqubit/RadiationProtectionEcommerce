import React, { useContext, useEffect, useState } from "react";
import { getHowItWorks } from "../../Api/services";
import styles from "./HowItWorks.module.css";
import config from "../../Api/config";
import { GlobalContext } from "../../context/Context";
import NavigationPath from "../../components/NavigationPath/NavigationPath";

/* Code added by Sai */
const HowItWorks = () => {
  const [data, setData] = useState([]);

  const { navigationPath, setNavigationPath } = useContext(GlobalContext);
  useEffect(() => {
    setNavigationPath([
      { name: "Home", path: "/" },
      { name: "How It Works", path: "/howitworks" },
    ]);
    window.scrollTo(0, 0);
  }, [setNavigationPath]);

  useEffect(() => {
    const fetchHowItWorks = async () => {
      const response = await getHowItWorks();
      if (response?.working) {
        setData(response.working);
      }
    };

    fetchHowItWorks();
  }, []);

  return (
    <div className={styles.pageFrame}>
      <div className={styles.pageContainer}>
        <div className={styles.pageHeading}>
          <NavigationPath
            className={styles.navPath}
            navigationPathArray={navigationPath}
          />
          <h2>How It Works</h2>
        </div>
        <div className={styles.wrapper}>
          {data.map((item, index) => (
            <div
              key={index}
              className={styles.container}
              style={{
                backgroundImage: item.background_image
                  ? `url(${config.baseURL}${item.background_image})`
                  : "none",
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",
              }}
            >
              <div className={styles.innerContainer}>
                {item.description && (
                  <div
                    className={styles.description}
                    dangerouslySetInnerHTML={{ __html: item.description }}
                  />
                )}
                {item.image && (
                  <img
                    src={`${config.baseURL}${item.image}`}
                    alt="Step"
                    className={styles.fwdImage}
                  />
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HowItWorks;

/* End of code addition by Sai */