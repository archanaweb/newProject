import React from 'react';
import { useSelector, useDispatch } from 'react-redux';

import {
  setCampaignFilterValue,
  setPublisherFilterValue,
  setAdvertiserFilterValue,
  setManagerFilterValue,
  setCurrencyFilterValue,
  setGoalFilterValue,
} from '../../../../redux/reducers/report/publisher-report-slice';

const currencyDropdown = [
  { value: ' INR' },
  { value: ' EURO' },
  { value: ' USD' },
  { value: ' AUD' },
  { value: ' GBP' },
];

const TopFilter = () => {
  const currencyFilterValue = useSelector(
    (state) => state.publisherReport.currencyFilterValue
  );
  const managerFilterValue = useSelector(
    (state) => state.publisherReport.managerFilterValue
  );
  const campaignFilterValue = useSelector(
    (state) => state.publisherReport.campaignFilterValue
  );
  const publisherFilterValue = useSelector(
    (state) => state.publisherReport.publisherFilterValue
  );
  const advertiserFilterValue = useSelector(
    (state) => state.publisherReport.advertiserFilterValue
  );
  const goalFilterValue = useSelector(
    (state) => state.campaignReport.goalFilterValue
  );
  const dispatch = useDispatch();
  const users = useSelector((state) => state.userDetail.dropdownUsers);
  const campaigns = useSelector((state) => state.campaign.dropdownCampaigns);
  const publishers = useSelector((state) => state.publisher.dropdownPublishers);
  const advertisers = useSelector(
    (state) => state.advertiser.dropdownAdvertisers
  );
  const goals = useSelector((state) => state.goal.dropdownGoals);

  return (
    <>
      <select
        name="publisherSelect"
        value={publisherFilterValue}
        onChange={(e) =>
          dispatch(setPublisherFilterValue({ publisher: e.target.value }))
        }
        className="form-control selectConrol"
      >
        <option value="">All Publisher</option>
        {publishers
          ? publishers.map((publisher) => (
              <option key={publisher.value} value={publisher.value}>
                {publisher.label}
              </option>
            ))
          : null}
      </select>

      <select
        name="campaignSelect"
        value={campaignFilterValue}
        onChange={(e) =>
          dispatch(setCampaignFilterValue({ campaign: e.target.value }))
        }
        className="form-control selectConrol"
      >
        <option value="">All Campaigns</option>
        {campaigns
          ? campaigns.map((campaign) => (
              <option key={campaign.value} value={campaign.value}>
                {campaign.label}
              </option>
            ))
          : null}
      </select>

      <select
        name="currencySelect"
        value={currencyFilterValue}
        onChange={(e) =>
          dispatch(setCurrencyFilterValue({ currency: e.target.value }))
        }
        className="form-control selectConrol"
      >
        <option value="">All Currency</option>
        {currencyDropdown.map((currency) => (
          <option key={currency.value} value={currency.value}>
            {currency.value}
          </option>
        ))}
      </select>

      <select
        name="goalSelect"
        className="form-control selectConrol"
        value={goalFilterValue}
        onChange={(e) => dispatch(setGoalFilterValue({ goal: e.target.value }))}
      >
        <option value="">All Goals</option>
        {goals
          ? goals.map((goal) => (
              <option key={goal.value} value={goal.value}>
                {goal.label}
              </option>
            ))
          : null}
      </select>

      <select
        name="advertiserSelect"
        value={advertiserFilterValue}
        onChange={(e) =>
          dispatch(setAdvertiserFilterValue({ advertiser: e.target.value }))
        }
        className="form-control selectConrol"
      >
        <option value="">All Advertiser</option>
        {advertisers
          ? advertisers.map((advertiser) => (
              <option key={advertiser.value} value={advertiser.value}>
                {advertiser.label}
              </option>
            ))
          : null}
      </select>

      <select
        name="managerSelect"
        value={managerFilterValue}
        onChange={(e) =>
          dispatch(setManagerFilterValue({ manager: e.target.value }))
        }
        className="form-control selectConrol"
      >
        <option value="">All Managers</option>
        {users
          ? users.map((user) => (
              <option key={user.value} value={user.value}>
                {user.label}
              </option>
            ))
          : null}
      </select>
    </>
  );
};

export default TopFilter;
