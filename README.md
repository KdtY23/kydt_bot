# Discord Bot Starter

Bot Discord sederhana dengan command ping menggunakan message prefix.

## Setup

### 1. Install Dependencies
```bash
npm install
```

### 2. Setup Discord Bot
1. Buka [Discord Developer Portal](https://discord.com/developers/applications)
2. Buat aplikasi baru → **New Application**
3. Masukkan nama → **Create**
4. Tab **Bot** → **Add Bot** → **Yes, do it!**
5. Copy **Token** dan paste ke file `.env` di `DISCORD_TOKEN`
6. Copy **Application ID** dan paste ke file `.env` di `CLIENT_ID`

### 3. Aktifkan Intents
1. Di tab **Bot**, scroll ke **Privileged Gateway Intents**
2. Aktifkan ✅ **Message Content Intent**
3. Klik **Save Changes**

### 4. Invite Bot ke Server
1. Tab **OAuth2** → **URL Generator**
2. Pilih scopes: ✅ **bot**
3. Pilih permissions: ✅ **Send Messages**, ✅ **Read Messages/View Channels**
4. Copy URL dan buka di browser
5. Pilih server → **Authorize**

## Run

```bash
node index.js
```

## Commands

- `!ping` - Test ping bot dan lihat latency

## Custom Prefix

Ubah prefix di file `.env`:
```
PREFIX=!
```
