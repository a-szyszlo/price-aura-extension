# 🛒 Price Aura – Chrome Extension

Price Aura is a Chrome Extension that connects with the **Price Aura WordPress plugin** to help users track price changes across online stores.  
Users can add product URLs directly from their browser, and the extension automatically checks for price updates through the connected WordPress backend.

---

## 🚀 Features

- 🔗 Connects directly with your Price Aura WordPress plugin  
- 🧠 Saves and manages tracked product URLs  
- 💬 Notifies users about price changes  
- 🔐 Uses JWT authentication for secure communication  
- ⚙️ Lightweight and privacy-friendly

---

## 🧩 Requirements

Before using this extension, make sure you have:

- The **Price Aura WordPress plugin** installed and active on your site  
- The REST API available at:
  ```
  https://yourdomain.com/wp-json/priceaura/v1/
  ```
- An active account created through the plugin or API  

⚠️ **Important:**  
After cloning this repository, open the file:

```
/popup.js
```

and replace the API URL with the address of your own WordPress installation that has the **Price Aura plugin** installed.  
Example:

```js
// inside popup.js
const apiBase = 'https://yourdomain.com/wp-json/priceaura/v1/';
```

This value must match your actual WordPress site URL — otherwise, the extension will not be able to connect or log in properly.

---

## 🧭 Installation (Development Mode)

Follow these steps to install the extension manually in Google Chrome:

1. **Clone or download this repository**
   ```bash
   git clone https://github.com/a-szyszlo/priceaura-extension.git
   ```

2. **Open Chrome and navigate to:**
   ```
   chrome://extensions/
   ```

3. **Enable Developer Mode**  
   Toggle the switch in the top-right corner.

4. **Click "Load unpacked"**  
   Then select the folder where this extension’s code is located (the one containing the `manifest.json` file).

5. The extension will now appear in your Chrome toolbar 🎉  
   Click the Price Aura icon to open it.

---

## ⚙️ Configuration

- In the extension settings, the **API URL** must match your WordPress site:
  ```
  https://yourdomain.com/wp-json/priceaura/v1/
  ```
- Log in using your account credentials created through the plugin.

Once logged in, you can start adding product URLs to track!

---

## 🔗 Related Project

👉 WordPress Plugin Repository:  
[https://github.com/a-szyszlo/priceaura](https://github.com/a-szyszlo/priceaura)

The WordPress plugin provides:
- Account management (register, login, delete, change password)
- REST API for communication with this Chrome Extension
- Price checking and product tracking endpoints

---

## 🧠 Future Enhancements

- Browser notifications for price drops  
- Multi-store comparison  
- Custom price alerts  
- Synchronization across devices

---