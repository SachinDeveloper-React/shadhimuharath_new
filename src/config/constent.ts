export const PROFILEURL = 'https://i.pravatar.cc/100';

export const locations = [
  {
    country: 'United States',
    code: 'US',
    states: [
      {
        state: 'California',
        code: 'CA',
        cities: ['Los Angeles', 'San Francisco', 'San Diego', 'Sacramento'],
      },
      {
        state: 'Texas',
        code: 'TX',
        cities: ['Houston', 'Austin', 'Dallas', 'San Antonio'],
      },
      {
        state: 'New York',
        code: 'NY',
        cities: ['New York City', 'Buffalo', 'Albany', 'Rochester'],
      },
    ],
  },
  {
    country: 'India',
    code: 'IN',
    states: [
      {
        state: 'Maharashtra',
        code: 'MH',
        cities: ['Mumbai', 'Pune', 'Nagpur', 'Nashik'],
      },
      {
        state: 'Karnataka',
        code: 'KA',
        cities: ['Bengaluru', 'Mysuru', 'Mangalore', 'Hubli'],
      },
      {
        state: 'Delhi',
        code: 'DL',
        cities: ['New Delhi', 'Dwarka', 'Rohini', 'Saket'],
      },
    ],
  },
  {
    country: 'Canada',
    code: 'CA',
    states: [
      {
        state: 'Ontario',
        code: 'ON',
        cities: ['Toronto', 'Ottawa', 'Hamilton', 'London'],
      },
      {
        state: 'British Columbia',
        code: 'BC',
        cities: ['Vancouver', 'Victoria', 'Kelowna', 'Surrey'],
      },
      {
        state: 'Quebec',
        code: 'QC',
        cities: ['Montreal', 'Quebec City', 'Laval', 'Gatineau'],
      },
    ],
  },
];

export const profileOptions = {
  maritalStatus: [
    { label: 'Single', value: 'single' },
    { label: 'Married', value: 'married' },
    { label: 'Divorced', value: 'divorced' },
    { label: 'Widowed', value: 'widowed' },
    { label: 'Separated', value: 'separated' },
    { label: 'Never Married', value: 'Never Married' },
  ],
  height: [
    { label: 'Below 5 ft', value: '<5ft' },
    { label: '5 ft', value: '5ft' },
    { label: '5 ft 1 in', value: '5ft1in' },
    { label: '5 ft 2 in', value: '5ft2in' },
    { label: '5 ft 3 in', value: '5ft3in' },
    { label: '5 ft 4 in', value: '5ft4in' },
    { label: '5 ft 5 in', value: '5ft5in' },
    { label: '5 ft 6 in', value: '5ft6in' },
    { label: '5 ft 7 in', value: '5ft7in' },
    { label: '5 ft 8 in', value: '5ft8in' },
    { label: '5 ft 9 in', value: '5ft9in' },
    { label: '5 ft 10 in', value: '5ft10in' },
    { label: '5 ft 11 in', value: '5ft11in' },
    { label: '6 ft', value: '6ft' },
    { label: '6 ft 1 in', value: '6ft1in' },
    { label: '6 ft 2 in', value: '6ft2in' },
    { label: 'Above 6 ft 2 in', value: '>6ft2in' },
  ],
  diet: [
    { label: 'Veg', value: 'vegetarian' },
    { label: 'Non-Veg', value: 'non_vegetarian' },
    { label: 'Vegan', value: 'vegan' },
    { label: 'Eggetarian', value: 'eggetarian' },
    { label: 'Jain', value: 'jain' },
    { label: 'Occasionally Non-Vegetarian', value: 'occasional_non_veg' },
    { label: 'Other', value: 'other' },
  ],
};

export const highestQualification = [
  { label: 'High School', value: 'high_school' },
  { label: 'Diploma', value: 'diploma' },
  { label: "Bachelor's Degree", value: 'bachelors' },
  { label: "Master's Degree", value: 'masters' },
  { label: 'Doctorate / PhD', value: 'phd' },
  { label: 'Professional Certification', value: 'certification' },
  { label: 'Other', value: 'other' },
];

export const religionOptions = [
  {
    label: 'Hindu',
    value: 'hindu',
    communities: [
      {
        label: 'Brahmin',
        value: 'brahmin',
        subCommunities: [
          { label: 'Iyer', value: 'iyer' },
          { label: 'Iyengar', value: 'iyengar' },
          { label: 'Saraswat', value: 'saraswat' },
        ],
      },
      {
        label: 'Kshatriya',
        value: 'kshatriya',
        subCommunities: [
          { label: 'Rajput', value: 'rajput' },
          { label: 'Reddy', value: 'reddy' },
        ],
      },
      {
        label: 'Vaishya',
        value: 'vaishya',
        subCommunities: [
          { label: 'Agarwal', value: 'agarwal' },
          { label: 'Maheshwari', value: 'maheshwari' },
        ],
      },
    ],
  },
  {
    label: 'Muslim',
    value: 'muslim',
    communities: [
      {
        label: 'Sunni',
        value: 'sunni',
        subCommunities: [
          { label: 'Hanafi', value: 'hanafi' },
          { label: 'Shafi', value: 'shafi' },
        ],
      },
      {
        label: 'Shia',
        value: 'shia',
        subCommunities: [
          { label: 'Ismaili', value: 'ismaili' },
          { label: 'Twelver', value: 'twelver' },
        ],
      },
    ],
  },
  {
    label: 'Christian',
    value: 'christian',
    communities: [
      {
        label: 'Catholic',
        value: 'catholic',
        subCommunities: [
          { label: 'Latin', value: 'latin' },
          { label: 'Syro-Malabar', value: 'syro_malabar' },
        ],
      },
      {
        label: 'Protestant',
        value: 'protestant',
        subCommunities: [
          { label: 'CSI', value: 'csi' },
          { label: 'Pentecostal', value: 'pentecostal' },
        ],
      },
    ],
  },
  {
    label: 'Sikh',
    value: 'sikh',
    communities: [
      {
        label: 'Jat',
        value: 'jat',
        subCommunities: [
          { label: 'Sandhu', value: 'sandhu' },
          { label: 'Gill', value: 'gill' },
        ],
      },
    ],
  },
  {
    label: 'Other',
    value: 'other',
    communities: [],
  },
];

export const genderOptions = ['Male', 'Female'];
