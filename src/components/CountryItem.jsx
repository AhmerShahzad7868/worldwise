import styles from "./CountryItem.module.css";

function CountryItem({ country }) {
 const { country: countryName, emoji } = country;

  return (
    <li className={styles.countryItem}>
      <img src={emoji} alt={`${countryName} flag`} className={styles.flag} />
      <span>{countryName}</span>
    </li>
  );
}

export default CountryItem;
