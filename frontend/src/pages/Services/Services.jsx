import React, { useContext, useEffect, useState } from "react";
import { getServices } from "../../Api/services";
import styles from "./Services.module.css";
import config from "../../Api/config";
import { GlobalContext } from "../../context/Context";
import NavigationPath from "../../components/NavigationPath/NavigationPath";

/* Code added by Sai */
const Services = () => {
  const [service, setService] = useState(null);

  useEffect(() => {
    getServices().then((res) => {
      if (res?.service) {
        setService(res.service);
      } else {
        setService(null);
      }
    });
  }, []);

  const { navigationPath, setNavigationPath } = useContext(GlobalContext);
  useEffect(() => {
    setNavigationPath([
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
    ]);
    window.scrollTo(0, 0);
  }, [setNavigationPath]);

  console.log("Fetched services:", service);

  return (
    <div className={styles.pageFrame}>
      <div className={styles.pageContainer}>
        <div className={styles.pageHeading}>
          <NavigationPath
            className={styles.navPath}
            navigationPathArray={navigationPath}
          />
          <h2>Services</h2>
        </div>
        <div className={styles.wrapper}>
          {service && (
            <div className={styles.container}>
              {service.image ? (
                <img
                  src={`${config.baseURL}${service.image}`}
                  alt="Service"
                  className={styles.fwdImage}
                />
              ) : (
                <div className={styles.imagePlaceholder}></div>
              )}

              <div className={styles.innerContainer}>
                <div className={styles.descContainer}>
                  {service.description ? (
                    <div
                      className={styles.description}
                      dangerouslySetInnerHTML={{ __html: service.description }}
                    />
                  ) : (
                    <p className={styles.noDescription}></p>
                  )}
                </div>

                  {service.link && (
                    <a
                      href={service.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.link}
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="32"
                        height="32"
                        viewBox="0 0 16 16"
                      >
                        <g
                          fill="none"
                          stroke="#8aadf4"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          stroke-width="1"
                        >
                          <path d="M14.5 8A6.5 6.5 0 0 1 8 14.5A6.5 6.5 0 0 1 1.5 8A6.5 6.5 0 0 1 8 1.5A6.5 6.5 0 0 1 14.5 8" />
                          <path d="M8 1.5c1.67 2 2.5 4.17 2.5 6.5s-.83 4.5-2.5 6.5m0-13A9.96 9.96 0 0 0 5.5 8c0 2.33.83 4.5 2.5 6.5m-5.5-4h11m-11-5h11" />
                        </g>
                      </svg>
                      {service.link}
                    </a>
                  )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Services;

/* End of code addition by Sai */