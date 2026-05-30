import styles from './page.module.css';

const images = [
  'https://scontent.fmnl13-2.fna.fbcdn.net/v/t39.30808-6/704167660_2526122991164576_2725285218129477689_n.jpg?stp=cp6_dst-jpg_tt6&_nc_cat=111&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeH66b0gazLgBzwBRvVcKwXqqlfX0LEAa9CqV9fQsQBr0CF07PcvNj1PkaN0Lnf1FkwKs2HwkEdyBNdJ8VzdO9_k&_nc_ohc=lXpUx2zH0ngQ7kNvwFluua5&_nc_oc=AdrYVjYyfKUaCHluqr9Ztw3xwMncLTyoR78bwo47vv9-9h6HkdS4wYGBuTOylNWY4q8CcnrgEdHVHPusKCJpAlQZ&_nc_zt=23&_nc_ht=scontent.fmnl13-2.fna&_nc_gid=uu7kOd_qwMZbwoNtKGf_Hw&_nc_ss=7b2a8&oh=00_Af7SDWPX_j8LK5NMro5sxgB-VHHrazu7hjHc6l9FccfYvw&oe=6A16BE5B',
  'https://scontent.fmnl13-1.fna.fbcdn.net/v/t39.30808-6/703571564_2526122981164577_3795895082827498170_n.jpg?stp=cp6_dst-jpg_tt6&_nc_cat=100&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeHhqF7DsQanoSShdOF_awD1ZOy6dQGQM6dk7Lp1AZAzp5qzB3lq4_02Mp81fjcMamq0RfnaZeNiXUu-_bfm2eGH&_nc_ohc=WpuFhBHMPYgQ7kNvwHdfOKP&_nc_oc=Adr36L6jniFmVioRtW8Stf4tYyyW7CszqO1eQYzZHW_kvZs0jycFHMr6K5HMa7jfuKjDA5pEjouiNNVRge_Z_SUG&_nc_zt=23&_nc_ht=scontent.fmnl13-1.fna&_nc_gid=91pJzi7Ld7ZBR2PSHNympg&_nc_ss=7b2a8&oh=00_Af56G2XlBp-4z2PexwgHw__kmHGuyb0otro3SGvnpyZ8nA&oe=6A16B9C2',
  'https://scontent.fmnl13-1.fna.fbcdn.net/v/t39.30808-6/705627429_2526123087831233_8734106302105970630_n.jpg?stp=cp6_dst-jpg_tt6&_nc_cat=104&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeEoH_NKg1lp2Fb99L9A2y9X3pZvSMWjqlrelm9IxaOqWjKfKwIaFMP4A0aOmPWxg_pOj0urOTPNMLeXPP_7Q7Md&_nc_ohc=zBJHtEM_iGEQ7kNvwHAuDNF&_nc_oc=AdpXsSKbOZ9Soo-HWOs6jqKCFrlhwYlbyBRdQtonnhABwXAMvKLbXehK-KNihEAB8Tht5yf2PiWRs6gloPtpP3UL&_nc_zt=23&_nc_ht=scontent.fmnl13-1.fna&_nc_gid=WRGo0bcQOYw120CWcf6hZg&_nc_ss=7b2a8&oh=00_Af4Wvqm43LJsrnEle8vDfl8oX8SmnmAyXCz7VYw2Cdzf0A&oe=6A169E81',
  'https://scontent.fmnl13-2.fna.fbcdn.net/v/t39.30808-6/705374187_2526123064497902_2764727470787249524_n.jpg?stp=cp6_dst-jpg_tt6&_nc_cat=106&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeFvaCLvp9jHnP2x-Q_LcdUyPISLHBmdApo8hIscGZ0CmlcHOSEQfacVhSd-tabUS6Mji_ZbHcvzTVpqe_X9ZTmy&_nc_ohc=aO_44N_MjMEQ7kNvwGXUI9h&_nc_oc=AdpVa_XLfmY6iBUBL0GX5-dyZaJHY77hgQYccuoIl1QbbN3TCz7HTg0T_q2aphJGRTA5NUC1auyWCMq4thVPfJf8&_nc_zt=23&_nc_ht=scontent.fmnl13-2.fna&_nc_gid=1ZsdU_DskAJaDJsO0Ia70w&_nc_ss=7b2a8&oh=00_Af5cdpUlpKNAwTug8NvBeOfNpnGVHyJcLYL7He1JmeSe5w&oe=6A16B910',
  'https://scontent.fmnl13-1.fna.fbcdn.net/v/t39.30808-6/703571564_2526122917831250_613002904618288441_n.jpg?stp=cp6_dst-jpg_tt6&_nc_cat=100&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeGP6Jpz82Rwud2c5XA3pima8lLi_fl27NDyUuL9-Xbs0NUFN69SPC_hqLKWNbhrzZHsj5m9_xaJmZfl7wjkN-k3&_nc_ohc=CZzyp7eJBz0Q7kNvwEhkWfq&_nc_oc=Adp7k5x8zGcxplTtfOnBzpxRhJj_RcImnmsgozJappJ6oE3DjWWykTFOekfGbthYXM_wR5YbPsAVYfmMbtce9Kua&_nc_zt=23&_nc_ht=scontent.fmnl13-1.fna&_nc_gid=_4BVFaQF89o4s9kzf8Oh0A&_nc_ss=7b2a8&oh=00_Af6QTGNAV4qqCGj41ng7utUaVwsbH-50aeqvj34E0c3aYw&oe=6A16B2FD',
  'https://scontent.fmnl13-1.fna.fbcdn.net/v/t39.30808-6/703715516_2526140387829503_5201898366459808570_n.jpg?stp=cp6_dst-jpg_tt6&_nc_cat=103&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeHxJAuMrZ2a2xPgonwprGbcjbr2dS2n04CNuvZ1LafTgPbWM0bbHnkSduf3ydonaJ--nWaPx0pDpsHLLobYysvu&_nc_ohc=pL-my1Phiz8Q7kNvwEUOhb6&_nc_oc=AdpBEPMRGshl7kSlEtaWmhjJs_2rP-3x-k6pbgZF_9GQ0CkzSu_BDU2CdCEDklA_gxG9xnNEg6tg0D1czsDQB5GR&_nc_zt=23&_nc_ht=scontent.fmnl13-1.fna&_nc_gid=ud5H6u4tfaA49cLvLcFtfA&_nc_ss=7b2a8&oh=00_Af7l6nIZYLrM7dlslQu856tKIUFQES_8ex6VvrQtxfKBVQ&oe=6A16A136',
  'https://scontent.fmnl13-4.fna.fbcdn.net/v/t39.30808-6/705717846_2526140351162840_7812518705417772997_n.jpg?stp=cp6_dst-jpg_tt6&_nc_cat=109&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeGfzneC6omavD6_LP-t_WfGN9yQkWaabWQ33JCRZpptZBaTBccjAhl32O9iqj-DM_W1NVNrZIh30ChsUr8bguG3&_nc_ohc=A4mFnQ20IPMQ7kNvwHwqVrJ&_nc_oc=AdqHlWLUxilHqtkeGc6vgQxj55ZH4fRu_X0N6qFViB_-oY75BkPVsm_v4z25IqEf3RrxYU2MLk_zmFahctDWIhJl&_nc_zt=23&_nc_ht=scontent.fmnl13-4.fna&_nc_gid=RwDrtlyxTmzXN3iNNM2nYA&_nc_ss=7b2a8&oh=00_Af7Nzfyxt3UhxwRezbwFRmTXYdruWN4E5Y3AUNp3ehJiUg&oe=6A16A24C',
  'https://scontent.fmnl13-1.fna.fbcdn.net/v/t39.30808-6/703752649_2526140341162841_8785679773824172835_n.jpg?stp=cp6_dst-jpg_tt6&_nc_cat=100&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeF8-4gX6EPpnyVHiMNatuq9iC3EehHLHbWILcR6EcsdtcJjiJdAcpu-k8v-ykORDOpqtMrSO6kIN1jFjE2XaM-o&_nc_ohc=kQrYgnXeQW8Q7kNvwGb8OTY&_nc_oc=AdpCMzgQFaxm1rCyiLEJo7ndgT4DpE-HTCKlIaiwxh_q196ygle1QlHLjqipvOLceYl-udrVqfuYK9OG3DdzdbWT&_nc_zt=23&_nc_ht=scontent.fmnl13-1.fna&_nc_gid=kcHdwAmLy9TzoBKuXkjPnw&_nc_ss=7b2a8&oh=00_Af6isXOqovHgnRNqjFRij-chc2fxUNIwzGxCkA6KyIHvEg&oe=6A16A601',
];

export default function GalleryPage() {
  return (
    <div className={styles.gallery}>
      <section className={styles.header}>
        <span className={styles.tag}>Memories</span>
        <h1 className={styles.title}>
          Photo <span className={styles.highlight}>Gallery</span>
        </h1>
      </section>

      <section className={styles.content}>
        <div className={styles.grid}>
          {images.map((src, i) => (
            <div key={i} className={styles.card}>
              <img src={src} alt={`Gallery ${i + 1}`} className={styles.image} />
              <div className={styles.overlay}>
                <span>Photo</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}