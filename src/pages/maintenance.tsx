import { Text, Page, Button } from '@vercel/examples-ui';
import { ButtonMui } from '@/components/Material UI/Button';
import { Stack, Box } from '@mui/material';
import maintenanceImage from '@/assets/images/maintenance/maintenance.png';
import { useRouter } from 'next/router';
import { Layout } from '@/layout/layout';
import Image from 'next/image';

function Home() {
  const { reload } = useRouter();

  return (
    <Layout>
      <div className='container mx-auto'>
        <section className="flex xs:px-8 flex-col items-center h-screen w-ful justify-center">
          <Box py={2}>
            <Image
              className='xs:w-[100] xs:h-[100]'
              width={200}
              height={200}
              src={maintenanceImage}
              alt={`maintenance image`} />
          </Box>
          <Text className="bg-gradient-to-r xs:my-2 from-[color:var(--clr-gradient-text)] to-[color:var(--clr-gradient-text-secondary)] bg-clip-text text-transparent leading-normal text-[55px] xs:text-2xl xs:leading-tight font-bold" variant="h1">Under Maintenance</Text>
          <Box className="mt-2 mb-3 flex flex-col items-center justify-center">
            <Text className=" w-3/5 xs:w-11/12 text-center text-3xl xs:text-sm xs:text-center font-regular text-[color:var(--clr-text-custom)]">
              This website currently undergoing maintenance build. Or you can try to refresh the page to see if the maintenance are done. Thank you for you patience
            </Text>
          </Box>
          <ButtonMui
            sx={{
              margin: "30px 0px",
              padding: "7px 30px",
              backgroundColor: "var(--clr-button)",
              borderColor: "var(--clr-button)",
              borderRadius: "15px",
              "&:hover": {
                backgroundColor: "var(--clr-link)",
                borderColor: "var(--clr-link)",
              },
              "&:not(:hover)": {
                backgroundColor: "var(--clr-button)",
                borderColor: "var(--clr-button)",
              },
              "@media(max-width: 600px)": {
                margin: '15px 0px'
              },
            }}
            className='w-[500px] xs:w-[200px]'
            onClick={reload}>
            Refresh
          </ButtonMui>
        </section>
      </div>
    </Layout>
  );
}

export default Home;
