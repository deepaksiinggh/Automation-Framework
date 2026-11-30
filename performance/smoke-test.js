import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
    vus: 5,
    duration: '30s',

    thresholds: {
        http_req_duration: ['p(95)<1000'],
        http_req_failed: ['rate<0.01'],
    },
};

export default function () {
    const response = http.get('https://test-api.k6.io/public/crocodiles/');

    check(response, {
        'status is 200': (res) => res.status === 200,
        'response time is below 1 second': (res) => res.timings.duration < 1000,
    });

    sleep(1);
}