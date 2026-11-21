import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  vus: 100,
  duration: '2m',
  thresholds: {
    http_req_failed: ['rate<0.01'],
    http_req_duration: ['p(95)<200'],
  },
};

export default function () {
  const res = http.get('https://campus-study.example.com/api/studies?page=1&limit=12');
  check(res, {
    'status is 200': (r) => r.status === 200,
  });
  sleep(1);
}
