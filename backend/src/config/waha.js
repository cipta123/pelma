import dotenv from 'dotenv';
import axios from 'axios';

dotenv.config();

const WAHA_API_URL = process.env.WAHA_API_URL || 'http://host.docker.internal:4000';
const WAHA_WEBHOOK_URL = process.env.WAHA_WEBHOOK_URL || 'http://host.docker.internal:4000/api/webhook/waha';
const WAHA_HEADER_KEY = process.env.WAHA_HEADER_KEY || 'X-Header-1';
const WAHA_HEADER_VALUE = process.env.WAHA_HEADER_VALUE || 'utserangkitasemua';

const wahaClient = axios.create({
  baseURL: WAHA_API_URL,
  headers: {
    'Content-Type': 'application/json',
    [WAHA_HEADER_KEY]: WAHA_HEADER_VALUE
  }
});

export { WAHA_WEBHOOK_URL, WAHA_HEADER_KEY, WAHA_HEADER_VALUE };
export default wahaClient;

