import axios from '../../../services/axios';

import { BASE_SERVER_URL } from '../../../constants/constants';

export function requestFetchPublisher({
  pageIndex,
  pageSize,
  statusFilterValue,
  countryFilterValue,
  managerFilterValue,
}) {
  const payload = {
    kind: 'traklead.SearchSpec',
    pagination: {
      offset: pageIndex,
      limit: pageSize,
    },
    listFilterResource: {
      fields: {
        status: statusFilterValue,
        managerId: managerFilterValue,
      },
    },
  };
  return axios.post(`${BASE_SERVER_URL}/publishers/search`, payload);
}

export function requestDropdownPublishers() {
  return axios.get(`${BASE_SERVER_URL}/publishers/dropdown`);
}
